const fs = require('node:fs/promises');
const path = require('node:path'); // Import path module

// This creates an absolute path to the file in the parent folder
const filePath = path.join(__dirname, '..', 'posts.json');

async function getStoredPosts() {
  try {
    const rawFileContent = await fs.readFile(filePath, { encoding: 'utf-8' });
    const data = JSON.parse(rawFileContent);
    return data.posts ?? [];
  } catch (error) {
    // If file is missing (ENOENT), return an empty array instead of crashing!
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

function storePosts(posts) {
  // Use 'filePath' to ensure we write to the same file we read from
  return fs.writeFile(filePath, JSON.stringify({ posts: posts || [] }));
}

module.exports = {
  getStoredPosts,
  storePosts
};