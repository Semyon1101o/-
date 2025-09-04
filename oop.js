import { v4 as uuidv4 } from 'uuid';

class Post {
  constructor(content) {
    this.id = uuidv4();
    this.content = content;
  }
}

class User {
  constructor(name, age) {
    this.postIds = [];
    this.posts = [];
    this.id = uuidv4();
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(this.name);
  }

  post(content) {
    const newPost = new Post(content);
    this.postIds.push(newPost.id);
    this.posts.push(newPost);
    return newPost;
  }

  findPost(content) {
    const found = this.posts.filter(p => p.content === content).map(p => p.id);
    if (found.length === 0) return null;
    return found.length === 1 ? found[0] : found;
  }


  deletePost(id) {
    const idx = this.posts.findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.posts.splice(idx, 1);
    const idIdx = this.postIds.indexOf(id);
    if (idIdx !== -1) this.postIds.splice(idIdx, 1);
    return true;
  }


  updatePost(id, newContent) {
    const post = this.posts.find(p => p.id === id);
    if (!post) return null;
    post.content = newContent;
    return post;
  }
}

// пример использования
const user1 = new User('Sasha', 24);
const p = user1.post('hi');
user1.post('hello');
console.log(findPost('hi')); // id
console.log(user1.updatePost(p.id, 'hey'));
console.log(user1.deletePost(p.id)); // true
console.log(user1);
