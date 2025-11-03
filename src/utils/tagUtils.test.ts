import { addTag, removeTag } from './tagUtils';

describe('tagUtils', () => {
  test('menambah tag baru', () => {
    const result = addTag([], 'Testing');
    expect(result).toEqual(['Testing']);
  });

  test('tidak menambah tag kosong', () => {
    const result = addTag(['Testing'], '   ');
    expect(result).toEqual(['Testing']);
  });

  test('tidak menambah tag duplikat', () => {
    const result = addTag(['Testing'], 'Testing');
    expect(result).toEqual(['Testing']);
  });

  test('menghapus tag berdasarkan index', () => {
    const result = removeTag(['Testing', 'TS'], 0);
    expect(result).toEqual(['TS']);
  });

  test('menghapus tag terakhir', () => {
    const result = removeTag(['Testing', 'Testing2', 'Testing3'], 2);
    expect(result).toEqual(['Testing', 'Testing2']);
  });

  test('tidak error jika index di luar jangkauan', () => {
    const result = removeTag(['Testing'], 10);
    expect(result).toEqual(['Testing']);
  });
});
