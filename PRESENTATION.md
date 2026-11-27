# CHECK BEFORE STARTING

open the browser and go to http://localhost:3000
shoud show "Internal server error"

prepare github repo: https://github.com/DominikKoniarz/lpd-2026.2

`~/lpd` is not created
`~/demo` is created and github repo is cloned

run `bun prepare.ts` to create the directories and files

`systemctl status lpd-2026.2` is running
`ss -tulpn` is listening on port 3000
`curl http://localhost:3000` is showing "Internal server error"
`journalctl -u lpd-2026.2` is showing "Error: Failed to start lpd-2026.2"
`cat logs/server.log` is showing "Error: Failed to start lpd-2026.2"
`du -sh logs/server.log` is showing "1.0G"

# 1. Easy stuff

`pwd` - print working directory (HERE I AM)

`ls` - list directory contents (WHAT'S HERE?)
`l a h` - list, all, hidden

`cd` - change directory (GO SOMEWHERE)

# 2. Show /

LOOK DOWN: (/home, /proc, /dev, /proc, /root, /etc)

# 3. Linux filesystem structure

```
/
├── bin/        essential user commands (ls, cp, bash)
├── boot/       kernel and bootloader files
├── dev/        device files (disks, terminals, null)
├── etc/        system configuration
├── home/       user home directories (/home/alice)
├── lib/        shared libraries for /bin and /sbin
├── media/      removable media mount points
├── mnt/        temporary mount points
├── opt/        optional third-party software
├── proc/       virtual filesystem of running processes
├── root/       home directory of the root user
├── run/        runtime data since last boot
├── sbin/       essential system commands (mount, fsck)
├── srv/        data for services (web, ftp)
├── sys/        virtual filesystem of kernel and devices
├── tmp/        temporary files, cleared on reboot
├── usr/        user programs and read-only data
│   ├── bin/    most user commands
│   ├── lib/    libraries for /usr/bin
│   ├── local/  software installed locally
│   └── share/  architecture-independent data
└── var/        variable data that changes at runtime
    ├── log/    log files
    ├── cache/  application cache
    └── tmp/    temporary files kept across reboots
```

# 4. GO TO /home/~

`cd ~`
`ls` (nothing?)
`ls -la` (l - list, a - all; with hidden files)

# 5. FIRST DIR AND A FILE

`mkdir lpd` (lpd - Linux Presentation Day)

`cd lpd`

`touch hello.txt`

`cat hello.txt` (CONTENT OF THE FILE)

`echo "Hello"`

`echo "Hello, LPD!" > hello.txt` (OVERWRITE THE FILE)
(TRY AGAIN - it overwrites)

`echo "Hello, LPD!" >> hello.txt` (APPEND TO THE FILE)

`nano hello.txt` (EDIT THE FILE)
(EDIT, SAVE, QUIT)

`cat hello.txt` (SEE CHANGES)

`rm hello.txt` (REMOVE THE FILE)

# 6. CREATE AN HTML FILE TO BE USED LATER

`nano index.html`
(type `Linux Presentation Day` into the file)
(SAVE, QUIT)

`cat index.html` (SEE THE FILE)

# 7. GO TO ~/demo

WE HAVE A WEB SERVER RUNNING

ADD SUDO IF NEEDED:
`systemctl status lpd-2026.2`
systemctl - CLI tool for controlling systemd services
systemd - the system and service manager | first process on boot, manages services

`ss -tulpn` (LISTENING PORTS - look for 3000)

SHOW `lpd-2026.2.service` file!!!

SHOW `ps aux` (PROCESS LIST)
SHOW `ps aux | grep lpd-2026.2` (PROCESS LIST FOR THE SERVICE)

## 7.1. CHECK THE APP

`curl http://localhost:3000` (CONTENT OF THE FILE)
OPEN BROWSER: http://localhost:3000
SHOULD SHOW: Internal server error

`journalctl -u lpd-2026.2` (LOGS OF THE SERVICE)
NOTICE THE ERROR

## 7.2. IDENTIFY THE ERROR

ALSO CHECK `logs/server.log`
`cat logs/server.log`

OOPS! HUGE FILE!
`du -sh logs/server.log` (CHECK SIZE)

`tail logs/server.log` (LAST LINES) `-n 100` (LAST 100 LINES)
`cat logs/server.log | tail` (USE PIPE TO TAIL)

`head logs/server.log` (FIRST LINES) `-n 100` (FIRST 100 LINES)
`cat logs/server.log | head` (USE PIPE TO HEAD)

`less logs/server.log` (VIEW THE FILE)
`cat logs/server.log | less` (USE PIPE TO LESS)

NOW WE KNOW WHAT TO FIX!

# 8. FIX THE ISSUE

WE HAVE ALREADY CREATED THE FILE `index.html` (`~/lpd/index.html`)

`cd ~/demo` (ENSURE WE ARE IN THE RIGHT DIRECTORY)
`cp ~/lpd/index.html ~/demo/public/index.html` (COPY THE FILE)

# 9. CHECK THE FIX

`curl http://localhost:3000` (CONTENT OF THE FILE)
OPEN BROWSER: http://localhost:3000
SHOULD SHOW: Linux Presentation Day

# 10. FREE UP SOME SPACE

IN `~/demo`
`du -sh ` (CHECK SIZE)
ESTIMATED SIZE!!! result can differ due to filesystem block sizes, hard links (somehow)

`rm -rf public/` (REMOVE THE DIRECTORY)
`du -sh ` (CHECK SIZE)

OTHER STUFF ABOUT DISK AND MEMORY:
`df -h` (CHECK DISK SPACE)
`free -h` (CHECK MEMORY)

`stat -f -c '%S bytes per block' public/`

DONE!!!
Web server is working!
Logs are cleaned up!
