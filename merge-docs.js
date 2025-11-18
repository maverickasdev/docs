const fs = require('fs');
const path = require('path');

// Function to remove frontmatter from markdown
function removeFrontmatter(content) {
  // Remove YAML frontmatter (--- ... ---)
  const frontmatterRegex = /^---\s*\n[\s\S]*?\n---\s*\n/;
  return content.replace(frontmatterRegex, '').trim();
}

// Function to get all markdown files in order
function getAllMarkdownFiles(dir, fileList = [], baseDir = dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  
  // Sort files: intro.md first, then directories, then other files
  const sortedFiles = files.sort((a, b) => {
    // intro.md always comes first
    if (a.name === 'intro.md') return -1;
    if (b.name === 'intro.md') return 1;
    
    // Directories before files
    if (a.isDirectory() && !b.isDirectory()) return -1;
    if (!a.isDirectory() && b.isDirectory()) return 1;
    
    // Alphabetical for rest
    return a.name.localeCompare(b.name);
  });
  
  for (const file of sortedFiles) {
    const filePath = path.join(dir, file.name);
    
    if (file.isDirectory()) {
      // Skip _category_.json and other non-markdown directories
      if (!file.name.startsWith('.')) {
        getAllMarkdownFiles(filePath, fileList, baseDir);
      }
    } else if (file.name.endsWith('.md')) {
      fileList.push(filePath);
    }
  }
  
  return fileList;
}

// Main function
function mergeDocs() {
  const docsDir = path.join(__dirname, 'docs');
  const outputFile = path.join(__dirname, 'docs.md');
  
  // Get all markdown files
  const markdownFiles = getAllMarkdownFiles(docsDir);
  
  console.log(`Found ${markdownFiles.length} markdown files`);
  
  let mergedContent = '# Complete Documentation\n\n';
  mergedContent += `*Generated from ${markdownFiles.length} documentation files*\n\n`;
  mergedContent += '---\n\n';
  
  // Process each file
  markdownFiles.forEach((filePath, index) => {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const cleanedContent = removeFrontmatter(content);
      
      // Get relative path for reference
      const relativePath = path.relative(docsDir, filePath);
      const fileName = path.basename(filePath, '.md');
      
      // Add section separator
      if (index > 0) {
        mergedContent += '\n\n---\n\n';
      }
      
      // Add file reference as comment
      mergedContent += `<!-- Source: ${relativePath} -->\n\n`;
      
      // Add the content
      mergedContent += cleanedContent;
      
      // Add spacing
      mergedContent += '\n\n';
      
      console.log(`✓ Processed: ${relativePath}`);
    } catch (error) {
      console.error(`✗ Error processing ${filePath}:`, error.message);
    }
  });
  
  // Write merged content
  fs.writeFileSync(outputFile, mergedContent, 'utf8');
  
  // Also copy to static folder for web access
  const staticDir = path.join(__dirname, 'static');
  if (!fs.existsSync(staticDir)) {
    fs.mkdirSync(staticDir, { recursive: true });
  }
  const staticFile = path.join(staticDir, 'docs.md');
  fs.writeFileSync(staticFile, mergedContent, 'utf8');
  
  console.log(`\n✅ Successfully merged ${markdownFiles.length} files into docs.md`);
  console.log(`📄 Output file: ${outputFile}`);
  console.log(`📄 Static file: ${staticFile}`);
}

// Run the script
mergeDocs();

