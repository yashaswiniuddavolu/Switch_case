const fs = require('fs');

const operation = process.argv[2];

switch (operation) {
  case 'write':
    fs.writeFileSync('data.txt', 'Hello guysssssssssssssssss');
    console.log('File created with initial content.');
    break;

  case 'read':
    const content = fs.readFileSync('data.txt', 'utf8');
    console.log('File Content:', content);
    break;

  case 'append':
    fs.appendFileSync('data.txt', '\nAppended content');
    console.log('Content appended to file.');
    break;

  case 'delete':
    fs.unlinkSync('data.txt');
    console.log('File deleted successfully.');
    break;

  default:
    console.log('Please enter a valid operation: write, read, append, or delete');
}
