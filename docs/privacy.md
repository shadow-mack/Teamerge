# Privacy

Teamerge runs on your Mac. Your code, prompts, terminals and agent conversations stay on your machine,
or travel directly between your teammates' machines through a relay your team hosts.

## Usage data

Teamerge builds published from this repository send no usage analytics. The **Settings → Privacy**
switch is kept for builds that configure an analytics key of their own; without one, nothing is sent
whichever way it is set.

## Feedback and crash reports

**Help → Send Feedback** sends nothing unless the build points `TEAMERGE_FEEDBACK_URL` at a service its
maintainer runs. Crash reports stay on your machine.

## Teamwork

Team traffic goes through the relay your team runs (`teamerge relay`, or **Host on This Mac**). Every
message is end-to-end encrypted to the teammate it is for, so the relay sees only sealed envelopes and
who is connected.

## Optional hosted services

A few optional features rely on hosted services when you turn them on: pairing a phone through the
public relay, push notifications to a phone, sharing a link to an artifact, and signing in to cloud
connectors. Each sends only what that feature needs, when you use it. Teamwork, worktrees, agents and
the CLI work without any of them.

## Questions

Open an issue at <https://github.com/shadow-mack/Teamerge/issues>.
