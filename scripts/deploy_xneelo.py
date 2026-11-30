"""Upload only the static export using explicit FTPS; never delete remote files."""
import ftplib
import json
import os
from pathlib import Path, PurePosixPath
import ssl
import sys


class SessionReuseFTP_TLS(ftplib.FTP_TLS):
    """Reuse the authenticated TLS session for servers requiring data-channel binding."""

    def ntransfercmd(self, cmd, rest=None):
        connection, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._prot_p:
            try:
                connection = self.context.wrap_socket(
                    connection, server_hostname=self.host, session=self.sock.session)
            except BaseException:
                connection.close()
                raise
        return connection, size


def main():
    mode = sys.argv[1] if len(sys.argv) == 2 else ''
    if mode not in ('backup', 'deploy'):
        raise SystemExit('Use: deploy_xneelo.py backup|deploy')
    names = ('XNEELO_FTP_HOST', 'XNEELO_FTP_USER', 'XNEELO_FTP_PASSWORD', 'XNEELO_FTP_DIR')
    config = {name: os.environ.get(name, '') for name in names}
    if not all(config.values()):
        raise SystemExit('Configure all XNEELO_FTP connection settings before deployment.')
    destination = config['XNEELO_FTP_DIR']
    if '..' in PurePosixPath(destination).parts or any(c in destination for c in '\r\n'):
        raise SystemExit('Invalid website directory.')
    source = Path('out')
    if not (source / 'index.html').is_file():
        raise SystemExit('Missing static export index.html.')
    files = sorted((p for p in source.rglob('*') if p.is_file()),
                   key=lambda p: (p.suffix == '.html', p.name == 'index.html', p.as_posix()))
    if any(p.is_symlink() for p in source.rglob('*')):
        raise SystemExit('Symlinks are not supported in deployment artifacts.')
    backup = Path('deployment-backup')
    ftp = SessionReuseFTP_TLS(context=ssl.create_default_context(), timeout=60)
    try:
        ftp.connect(config['XNEELO_FTP_HOST'], 21)
        ftp.login(config['XNEELO_FTP_USER'], config['XNEELO_FTP_PASSWORD'])
        ftp.prot_p()
        # Destination must exist: a typo must not silently deploy into a new site.
        ftp.cwd(destination)
        root = ftp.pwd()
        existing = []
        missing = []
        for local in files:
            relative = local.relative_to(source)
            ftp.cwd(root)
            present = True
            for part in relative.parts[:-1]:
                entries = {PurePosixPath(name.rstrip('/')).name for name in ftp.nlst()}
                if part not in entries:
                    if mode == 'backup':
                        present = False
                        break
                    ftp.mkd(part)
                ftp.cwd(part)
            if mode == 'backup':
                entries = {PurePosixPath(name.rstrip('/')).name for name in ftp.nlst()} if present else set()
                if relative.name in entries:
                    target = backup / 'files' / relative
                    target.parent.mkdir(parents=True, exist_ok=True)
                    with target.open('wb') as stream:
                        ftp.retrbinary('RETR ' + relative.name, stream.write)
                    existing.append(relative.as_posix())
                else:
                    missing.append(relative.as_posix())
            else:
                with local.open('rb') as stream:
                    ftp.storbinary('STOR ' + relative.name, stream)
        if mode == 'backup':
            backup.mkdir(exist_ok=True)
            (backup / 'manifest.json').write_text(json.dumps({'existing': existing, 'new': missing}, indent=2))
        print(f'{mode}: processed {len(files)} website files.')
    finally:
        ftp.close()


if __name__ == '__main__':
    main()
