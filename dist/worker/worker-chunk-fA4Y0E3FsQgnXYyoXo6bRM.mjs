import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{Kk as t,Uk as n}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{n as r,t as i}from"./worker-chunk-C0LcUi7B0iF8boOlvsnOWu.mjs";import{once as a}from"node:events";async function installUbuntuBwrapProfile(){let e=[`--`,`/usr/bin/env`,`-i`,...s,`/bin/sh`,`-eu`,`-c`,o],n=t(`/usr/bin/sudo`,e,{cwd:`/`,env:{PATH:`/usr/sbin:/usr/bin`},stdio:`inherit`}),[r,i]=await a(n,`exit`);if(r!==0)throw Error(`sudo failed (${i??`exit code ${r}`}).`)}async function offerUbuntuBwrapProfile(e){if(!e?.repairMode.canPrompt||!process.stdout.isTTY||e.repairMode.shouldRepair||e.repairMode.shouldForce||e.repairMode.updateInProgress||!await e.confirmRuntimeRepair({message:`Load Ubuntu's packaged Bubblewrap AppArmor profile now using sudo? This refreshes APT package lists, downloads (but does not install) apparmor-profiles, installs bubblewrap if missing, and enables only bwrap-userns-restrict for all callers of /usr/bin/bwrap on this host. The repair stops if the host disables unprivileged user namespaces.`,initialValue:!1,requiresInteractiveConfirmation:!0}))return!1;try{await installUbuntuBwrapProfile()}catch(e){return r(`Could not apply Ubuntu's Bubblewrap profile: ${e instanceof Error?e.message:String(e)}`,`Sandbox`),!1}return!0}var o,s,c,l=e((()=>{i(),n(),o=String.raw`cd /
umask 022
die() { echo "$*" >&2; exit 1; }
clone=/proc/sys/kernel/unprivileged_userns_clone
if [ -e "$clone" ]; then
  value=$(/usr/bin/cat "$clone") || die "Cannot read kernel.unprivileged_userns_clone; stopping."
  [ "$value" = 1 ] || die "kernel.unprivileged_userns_clone=$value: user namespaces are disabled. No repair was applied; ask the host administrator."
fi
name=bwrap-userns-restrict
dir=/etc/apparmor.d
active=$dir/$name
awk '/^(bwrap|unpriv_bwrap) \(/ {
  print "Already loaded: " $0; exit 1
}' /sys/kernel/security/apparmor/profiles >&2
for marker in disable force-complain; do
  file=$dir/$marker/$name
  if [ -e "$file" ] || [ -L "$file" ]; then die "Refusing $file"; fi
done
trusted() {
  [ "$(find "$1" -maxdepth 0 -type "$2" -uid 0 ! -perm /022)" = "$1" ]
}
trusted /etc d || die "Unsafe /etc"
trusted "$dir" d || die "Unsafe $dir"
publish=yes
if [ -e "$active" ] || [ -L "$active" ]; then
  trusted "$active" f || die "Unsafe $active"
  publish=no
fi
stage=$(mktemp -d "$dir/.openclaw-bwrap.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
trap 'exit 1' HUP INT TERM
cd "$stage" || exit 1
apt-get update
apt-get download apparmor-profiles
dpkg-deb --fsys-tarfile ./apparmor-profiles_*.deb > data.tar
member=./usr/share/apparmor/extra-profiles/$name
tar -xOf data.tar "$member" > "$name"
[ -s "$name" ] || die "Missing packaged profile"
if [ "$publish" = no ]; then
  cmp -s "$name" "$active" || die "Local profile differs: $active"
fi
names=$(apparmor_parser --skip-cache --names "$stage/$name")
expected=$(printf '%s\n' bwrap unpriv_bwrap)
[ "$(printf '%s\n' "$names" | sort)" = "$expected" ] ||
  die "Unexpected AppArmor profile names: $names"
[ "$(cat /sys/kernel/security/apparmor/features/policy/set_load)" = yes ] ||
  die "Kernel cannot add both profiles together"
apparmor_parser --skip-cache --stdout "$stage/$name" > policy.bin
[ -s policy.bin ] || die "No compiled Bubblewrap policy"
if [ ! -x /usr/bin/bwrap ]; then
  if [ -e "$clone" ]; then
    settings=$(sysctl --dry-run --system)
    printf '%s
' "$settings" | awk '$1 == "kernel.unprivileged_userns_clone" && $3 != 1 { exit 1 }' ||
      die "Installing bubblewrap would reapply a different kernel.unprivileged_userns_clone setting; stopping."
  fi
  set -- --no-upgrade --no-remove --no-install-recommends bubblewrap
  plan=$(apt-get --simulate install "$@")
  printf '%s\n' "$plan" | awk '
    /^(Inst|Conf|Remv) / && ($2 != "bubblewrap" || $3 ~ /^\[/) {
      print "Refusing additional package work: " $0; exit 1
    }' >&2
  NEEDRESTART_SUSPEND=1 apt-get --yes install "$@" </dev/null
fi
chmod 0644 "$name"
apparmor_parser --add --binary policy.bin
if [ "$publish" = yes ]; then
  ln -T "$name" "$active" || die "Policy is live but could not be saved to $active"
fi`,s=[`PATH=/usr/sbin:/usr/bin`,`HOME=/root`,`LC_ALL=C`],c=[`/usr/bin/sudo -- /usr/bin/env -i \\`,`${s.join(` `)} /bin/sh -eu <<'BWRAP_PROFILE'`,o,`BWRAP_PROFILE`].join(`
`)}));export{offerUbuntuBwrapProfile as n,c as r,l as t};