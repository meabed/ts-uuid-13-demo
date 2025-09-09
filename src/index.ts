import { v4 as uuidv4 } from 'uuid';

export function getHelloWorld(): string {
  return 'Hello World';
}

export function generateUUID(): string {
  return uuidv4();
}

export function getHelloWorldWithUUID(): { message: string; uuid: string } {
  return {
    message: getHelloWorld(),
    uuid: generateUUID()
  };
}

if (require.main === module) {
  const result = getHelloWorldWithUUID();
  console.log(`${result.message} - UUID: ${result.uuid}`);
}