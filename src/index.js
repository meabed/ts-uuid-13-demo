import { v4 as uuidv4 } from 'uuid';

export function getHelloWorld() {
  return 'Hello World';
}

export function generateUUID() {
  return uuidv4();
}

export function getHelloWorldWithUUID() {
  return {
    message: getHelloWorld(),
    uuid: generateUUID(),
  };
}

const result = getHelloWorldWithUUID();
console.log(`${result.message} - UUID: ${result.uuid}`);