# 1. Easy stuff

pwd - print working directory (HERE I AM)

ls - list directory contents (WHAT'S HERE?)
l a h

cd - change directory (GO SOMEWHERE)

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

cd ~
ls (nothing?)
ls -la (l - list, a - all; with hidden files)

# 5. FIRST DIR AND A FILE

mkdir lpd (lpd - Linux Presentation Day)

cd lpd

touch hello.txt

cat hello.txt (CONTENT OF THE FILE)

echo "Hello"

echo "Hello, LPD!" > hello.txt (OVERWRITE THE FILE)
(TRY AGAIN - it overwrites)

echo "Hello, LPD!" >> hello.txt (APPEND TO THE FILE)

nano hello.txt (EDIT THE FILE)
(EDIT, SAVE, QUIT)

cat hello.txt (SEE CHANGES)

rm hello.txt (REMOVE THE FILE)

# 6. CREATE AN HTML FILE TO BE USED LATER

nano index.html
(type `Linux Presentation Day` into the file)
(SAVE, QUIT)

cat index.html (SEE THE FILE)

# 7. GO TO ~/demo
