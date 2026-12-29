
# CI/CD Security Policy

## Security Scanning

The pipeline performs:

- Static Application Security Testing using Semgrep.
- Dependency vulnerability scanning using npm audit.
- Secret detection using Gitleaks.

## Severity Policy

- Critical: Block the pipeline.
- High: Block the pipeline.
- Medium: Review and document.
- Low: Track and resolve according to risk.

## Workflow Security

- Use least-privilege GitHub token permissions.
- Pin third-party actions to verified full commit SHAs.
- Never expose production secrets to untrusted pull requests.
- Do not execute untrusted code through pull_request_target.

## Secret Management

- Never commit API keys or passwords.
- Rotate exposed credentials immediately.
- Store production secrets in approved secret-management systems.

## Exception Handling

Security exceptions require documented justification,
an owner, an expiry date, and approval.
