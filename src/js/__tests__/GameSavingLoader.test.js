import GameSavingLoader from '../GameSavingLoader';
import read from '../reader';
import json from '../parser';
import GameSaving from '../GameSaving';

jest.mock('../reader');
jest.mock('../parser');

describe('GameSavingLoader', () => {
  const mockBuffer = new ArrayBuffer(10);
  const mockJsonString = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
  const expectedSaving = new GameSaving(JSON.parse(mockJsonString));

  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('проверка загрузки и парсинга', async () => {
    read.mockResolvedValue(mockBuffer);
    json.mockResolvedValue(mockJsonString);

    const result = await GameSavingLoader.load();

    expect(read).toHaveBeenCalledTimes(1);
    expect(json).toHaveBeenCalledTimes(1);
    expect(json).toHaveBeenCalledWith(mockBuffer);
    expect(result).toEqual(expectedSaving);
    expect(result).toBeInstanceOf(GameSaving);
  });

  test('Обработка ошибок при чтении', async () => {
    const error = new Error('Read failed');
    read.mockRejectedValue(error);

    await expect(GameSavingLoader.load()).rejects.toThrow('Read failed');
    expect(json).not.toHaveBeenCalled();
  });

  test('Обработка ошибок json (парсинга)', async () => {
    read.mockResolvedValue(mockBuffer);
    const error = new Error('Parse failed');
    json.mockRejectedValue(error);

    await expect(GameSavingLoader.load()).rejects.toThrow('Parse failed');
  });
});