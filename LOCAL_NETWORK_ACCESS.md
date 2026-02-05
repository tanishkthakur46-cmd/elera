# 📱 Access Elera on Your Local Network (WiFi)

## 🎯 Quick Test - Share with Friends on Same WiFi

Before deploying to the internet, you can test your platform with friends/classmates on the **same WiFi network**.

---

## 🚀 How to Enable Local Network Access

### Step 1: Find Your Local IP Address

**On Mac:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

You'll see something like:
```
inet 192.168.1.100 netmask 0xffffff00 broadcast 192.168.1.255
```

Your IP is: **192.168.1.100** (yours will be different)

**Or use this simpler command:**
```bash
ipconfig getifaddr en0
```

---

### Step 2: Make Sure Server is Running

Your server is already configured to accept connections from other devices!

Check if it's running:
```bash
# Should show the server process
ps aux | grep "server-production"
```

If not running:
```bash
cd ~/Desktop/elera-platform
node server/server-production.js
```

---

### Step 3: Share Your URL

**Your local network URL:**
```
http://YOUR_IP_ADDRESS:3000
```

**Example:**
```
http://192.168.1.100:3000
```

---

## 📱 How Others Can Access

### On Mobile Phone (Same WiFi):
1. Connect to the **same WiFi** network
2. Open browser (Safari, Chrome, etc.)
3. Type: `http://192.168.1.100:3000`
4. Press Enter
5. Elera platform loads! 🎉

### On Another Laptop (Same WiFi):
1. Connect to the **same WiFi** network
2. Open browser
3. Type: `http://192.168.1.100:3000`
4. Platform works perfectly!

---

## ✅ What Works on Local Network

- ✅ Registration and Login
- ✅ Taking quizzes
- ✅ Viewing worksheets
- ✅ Downloading worksheets
- ✅ Progress tracking
- ✅ All features work!

---

## 🔒 Security Note

**Local network access is safe because:**
- Only people on your WiFi can access it
- Not accessible from the internet
- Perfect for testing with classmates
- No security risks

---

## 🌐 Limitations

**Local Network Access:**
- ❌ Only works on same WiFi
- ❌ Doesn't work from outside your network
- ❌ Stops working when you turn off your computer
- ❌ Not accessible from internet

**Internet Deployment (Render, etc.):**
- ✅ Works from anywhere in the world
- ✅ Works 24/7
- ✅ Accessible from any device
- ✅ Professional URL

---

## 🎓 Use Cases

### Good for Local Network:
- Testing with classmates in same room
- Classroom demonstrations
- Quick testing before deployment
- School computer lab (all on same network)

### Need Internet Deployment for:
- Students at home
- Remote learning
- Multiple locations
- 24/7 availability
- Professional use

---

## 🔧 Troubleshooting

### Problem: Can't access from other device

**Solution 1: Check Firewall**
```bash
# On Mac, allow incoming connections
# System Preferences → Security & Privacy → Firewall
# Make sure Node is allowed
```

**Solution 2: Verify Same WiFi**
```bash
# Both devices must be on SAME WiFi network
# Check WiFi name on both devices
```

**Solution 3: Check IP Address**
```bash
# Make sure you're using correct IP
ipconfig getifaddr en0
```

### Problem: Connection refused

**Solution: Restart Server**
```bash
# Stop server (Ctrl+C)
# Start again
cd ~/Desktop/elera-platform
node server/server-production.js
```

---

## 📊 Quick Comparison

| Feature | Local Network | Internet Deployment |
|---------|--------------|---------------------|
| **Access** | Same WiFi only | Anywhere in world |
| **Setup Time** | 1 minute | 15 minutes |
| **Cost** | FREE | FREE (Render) |
| **Availability** | When computer on | 24/7 |
| **URL** | IP address | Professional URL |
| **Best For** | Testing | Production |

---

## 🎯 Recommended Workflow

1. **Test Locally First** (1 minute)
   - Use local network access
   - Test with friends on same WiFi
   - Make sure everything works

2. **Deploy to Internet** (15 minutes)
   - Follow QUICK_DEPLOY.md
   - Get professional URL
   - Share with everyone

---

## 📱 Example Scenario

**Classroom Demo:**
```
1. Teacher's laptop runs Elera
2. Teacher's IP: 192.168.1.100
3. Students connect to school WiFi
4. Students open: http://192.168.1.100:3000
5. Everyone can use Elera!
```

**After Class:**
```
1. Deploy to Render.com
2. Get URL: https://elera-learning-platform.onrender.com
3. Students can access from home
4. Available 24/7
```

---

## 🚀 Quick Start Commands

```bash
# Find your IP
ipconfig getifaddr en0

# Start server
cd ~/Desktop/elera-platform
node server/server-production.js

# Share this URL with others on same WiFi:
# http://YOUR_IP:3000
```

---

## ✨ Summary

**Local Network Access:**
- ⚡ **Fast setup** (1 minute)
- 🏫 **Perfect for classroom**
- 🔒 **Safe and secure**
- 📱 **Works on all devices** (same WiFi)

**For real-world use, deploy to internet using QUICK_DEPLOY.md!**

---

**Your local network URL:**
```
http://YOUR_IP_ADDRESS:3000
```

**Find your IP:**
```bash
ipconfig getifaddr en0
```

**Start sharing with friends on your WiFi!** 🎉