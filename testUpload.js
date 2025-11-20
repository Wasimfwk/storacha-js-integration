import * as Client from '@storacha/client'
import { filesFromPaths } from 'files-from-path'
import fs from 'fs'

// 1. Initialize client
const client = await Client.create()

// 2. Login with your email
await client.login('wasimfwk@gmail.com')   // your email

// 3. Create a test file
const TEST_FILE = 'hello.txt'
fs.writeFileSync(TEST_FILE, "Hello Storacha! This is my first JS integration test.")

// 4. Convert local file → File object for Storacha
const files = await filesFromPaths([TEST_FILE])

// 5. Upload file using uploadDirectory()
console.log("Uploading file… please wait...")
const cid = await client.uploadDirectory(files)

// 6. Print results
console.log("\n=== UPLOAD SUCCESSFUL ===")
console.log("Content CID:", cid.toString())
console.log("Gateway URL:")
console.log(`https://ipfs.io/ipfs/${cid}/hello.txt`)
console.log(`https://dweb.link/ipfs/${cid}/hello.txt`)
console.log("\nYour JavaScript Integration Pro task is complete! 🎉")
