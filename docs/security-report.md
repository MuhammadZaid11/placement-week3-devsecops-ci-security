
# Week 3 — DevSecOps Security Pipeline Report

## 1. Project Overview

Project: Week 3 DevSecOps Security Pipeline

Repository:
https://github.com/MuhammadZaid11/placement-week3-devsecops-ci-security

Objective:
Implement automated security checks in GitHub Actions to identify application vulnerabilities, insecure code patterns, and exposed secrets.

## 2. Security Tools

| Tool | Purpose |
|---|---|
| npm audit | Node.js dependency vulnerability scanning |
| Semgrep | Static Application Security Testing (SAST) |
| Gitleaks | Secret detection |
| Composer audit | PHP dependency audit, if applicable |
| pip-audit | Python dependency audit, if applicable |

## 3. Pipeline Security Controls

- Automated application tests
- Dependency vulnerability scanning
- Static code analysis
- Secret detection
- Pull Request security verification

## 4. Security Severity Policy

| Severity | Policy |
|---|---|
| Critical | Block |
| High | Block |
| Medium | Review and track |
| Low | Monitor |

## 5. Verification Results

| Security Check | Result | Evidence |
|---|---|---|
| Application tests | Pending verification | GitHub Actions |
| npm audit | Pending verification | GitHub Actions |
| Semgrep | Pending verification | GitHub Actions |
| Gitleaks | Pending verification | GitHub Actions |
| Pull Request checks | Pending verification | GitHub PR |

Replace Pending verification only after checking the actual results.

## 6. Findings and Remediation

Document actual findings here.

For each finding include:
- Finding:
- Severity:
- Affected component:
- Remediation:
- Verification:

If no findings were reported, write that the scanner reported no findings. Do not claim the application is completely vulnerability-free.

## 7. Conclusion

The project implements an automated DevSecOps CI security pipeline using GitHub Actions. Security checks are integrated into the development workflow to help detect vulnerabilities and exposed secrets before code is merged.
