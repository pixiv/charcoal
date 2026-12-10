#!/usr/bin/env bash
set -euo pipefail

branch=automation/prune-security-overrides
marker='<!-- charcoal:prune-security-overrides -->'
title='chore(deps): remove obsolete security overrides'
bot="${APP_SLUG}[bot]"
repo="$GITHUB_REPOSITORY"

main_sha=$(gh api "repos/$repo/git/ref/heads/main" --jq .object.sha)
if [[ "$main_sha" != "$BASE_SHA" ]]; then
  echo "main moved after validation. The next run will retry."
  exit 0
fi

open=$(gh pr list --repo "$repo" --base main --head "$branch" --state open \
  --json number,author,body,headRefOid,isCrossRepository \
  --jq 'map(select(.isCrossRepository | not)) | first // empty')

if [[ -n "$open" ]] && ! jq -e --arg bot "$bot" --arg marker "$marker" \
  '.author.login == $bot and (.body | contains($marker))' <<< "$open" > /dev/null; then
  echo "The open PR on $branch is not owned by this workflow." >&2
  exit 1
fi

check_owned_tip() {
  local sha="$1"
  if ! gh api "repos/$repo/commits/$sha" |
    jq -e --arg bot "$bot" --arg marker "$marker" \
      '.author.login == $bot and (.commit.message | contains($marker))' > /dev/null; then
    echo "The existing branch tip is not owned by this workflow." >&2
    exit 1
  fi
}

if [[ "$HAS_CHANGES" == false ]]; then
  if [[ -n "$open" ]]; then
    check_owned_tip "$(jq -r .headRefOid <<< "$open")"
    number=$(jq -r .number <<< "$open")
    gh pr close "$number" --repo "$repo" --comment 'No security overrides can be removed from the current main branch.'
  fi
  exit 0
fi

gh auth setup-git
remote_sha=$(git ls-remote --exit-code origin "refs/heads/$branch" | cut -f1) || {
  status=$?
  if [[ "$status" != 2 ]]; then exit "$status"; fi
  remote_sha=
}
if [[ -n "$remote_sha" ]]; then
  check_owned_tip "$remote_sha"
fi

git apply --index --include=pnpm-workspace.yaml --include=pnpm-lock.yaml \
  "$RUNNER_TEMP/security-overrides.patch"
git diff --cached --check
git diff --cached --exit-code -- . ':!pnpm-workspace.yaml' ':!pnpm-lock.yaml'
if git diff --cached --quiet -- pnpm-workspace.yaml ||
   git diff --cached --quiet -- pnpm-lock.yaml; then
  echo "The validated patch must update the workspace and lockfile." >&2
  exit 1
fi

if [[ -n "$open" && -n "$remote_sha" ]]; then
  git fetch --no-tags origin "refs/heads/$branch"
  if [[ "$(git rev-parse FETCH_HEAD)" == "$remote_sha" ]] &&
     [[ "$(git rev-parse "$remote_sha^")" == "$BASE_SHA" ]] &&
     git diff --cached --quiet "$remote_sha"; then
    echo "The existing pull request already contains the validated changes."
    exit 0
  fi
fi

bot_id=$(gh api "users/$bot" --jq .id)
git -c user.name="$bot" -c user.email="$bot_id+$bot@users.noreply.github.com" \
  commit -m "$title" -m "$marker"
git push --force-with-lease="refs/heads/$branch:$remote_sha" origin "HEAD:refs/heads/$branch"

body_file="$RUNNER_TEMP/security-overrides-pr.md"
{
  printf '%s\n' "$marker"
  printf 'This workflow removed security overrides that are no longer needed at `%s`.\n\n' "$BASE_SHA"
  cat <<'BODY'
It regenerated the pnpm lockfile, checked the fixed version floors and compared pnpm audit findings with main. Frozen install, build, ESLint, icons-cli and token-cli tests, and the Storybook build passed.
BODY
} > "$body_file"

if [[ -n "$open" ]]; then
  number=$(jq -r .number <<< "$open")
  gh api --method PATCH "repos/$repo/pulls/$number" -f title="$title" -F "body=@$body_file" --jq .html_url
else
  gh pr create --repo "$repo" --base main --head "$branch" --title "$title" --body-file "$body_file"
fi
