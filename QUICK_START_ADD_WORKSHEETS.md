# 📚 Quick Start: Add Your Worksheets

## 🎯 3 Simple Steps

### Step 1: Open the Worksheets Folder

**Your folder location:**
```
/Users/tanishkthakur/Desktop/elera-platform/client/public/worksheets/
```

**How to open it:**
1. Open **Finder**
2. Press **Cmd+Shift+G**
3. Paste: `~/Desktop/elera-platform/client/public/worksheets`
4. Press **Enter**

You'll see 9 folders (one for each subject).

---

### Step 2: Add Your Files

**Choose a subject folder and add your PDF:**

Example for **Data Structures & Algorithms**:
1. Open the `daa` folder
2. Copy your PDF file here
3. Rename it to: `worksheet-1.pdf`

**File Naming Rules:**
- ✅ `worksheet-1.pdf` (correct)
- ✅ `worksheet-2.pdf` (correct)
- ❌ `Worksheet 1.pdf` (wrong - has space and capital W)
- ❌ `worksheet_1.pdf` (wrong - has underscore)

**Supported formats:**
- PDF files (`.pdf`) - **Recommended**
- Word files (`.docx`, `.doc`)

---

### Step 3: Test Your Worksheet

1. Open browser: `http://localhost:3000`
2. Login to Elera
3. Click **"Worksheets"** in the menu
4. Select your subject
5. Click **"Download PDF"**
6. Your file downloads! 🎉

---

## 📁 Subject Folders

| Folder | Subject |
|--------|---------|
| `daa` | Data Structures & Algorithms |
| `os` | Operating Systems |
| `dbms` | Database Management Systems |
| `networks` | Computer Networks |
| `cloud` | Cloud Computing |
| `iot` | Internet of Things |
| `ai` | Principles of AI |
| `fullstack` | Full Stack Development |
| `cpp` | C++ Programming |

---

## 📝 Example: Adding Your First Worksheet

Let's add a worksheet for **Arrays and Strings** in Data Structures:

```bash
# 1. Navigate to the folder
cd ~/Desktop/elera-platform/client/public/worksheets/daa

# 2. Copy your file (replace with your actual file path)
cp ~/Downloads/my-arrays-worksheet.pdf worksheet-1.pdf

# 3. Done! Test it in the browser
```

---

## 🔢 Worksheet Numbers

Each subject has 10 worksheets (numbered 1-10):

### Data Structures & Algorithms (daa):
- `worksheet-1.pdf` → Arrays and Strings
- `worksheet-2.pdf` → Linked Lists
- `worksheet-3.pdf` → Stacks and Queues
- ... up to `worksheet-10.pdf`

### Operating Systems (os):
- `worksheet-1.pdf` → Process Management
- `worksheet-2.pdf` → CPU Scheduling
- ... up to `worksheet-10.pdf`

*(See WORKSHEETS_GUIDE.md for complete list)*

---

## ❓ Troubleshooting

**Problem:** File doesn't download
- Check file name is exactly: `worksheet-1.pdf` (lowercase, hyphen)
- Check file is in the correct folder
- Refresh your browser

**Problem:** Need to rebuild
```bash
cd client
npm run build
cd ..
node server/server-production.js
```

---

## 🎓 You're All Set!

Your worksheets folder is ready. Just drag and drop your PDF files with the correct names, and students can download them from the platform!

**Need more help?** Check `WORKSHEETS_GUIDE.md` for detailed information.