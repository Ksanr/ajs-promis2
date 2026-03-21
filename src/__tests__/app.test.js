import { run } from '../app';
import GameSavingLoader from '../js/GameSavingLoader';

jest.mock('../js/GameSavingLoader');

describe('app', () => {
  let consoleLogSpy;
  let consoleErrorSpy;

  beforeEach(() => {
    jest.resetAllMocks();
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  test('должен успешно загрузить сохранение и вывести в консоль', async () => {
    const mockSaving = {
      id: 9,
      created: 1546300800,
      userInfo: {
        id: 1,
        name: 'Hitman',
        level: 10,
        points: 2000,
      },
    };
    GameSavingLoader.load.mockResolvedValue(mockSaving);

    await run();

    expect(consoleLogSpy).toHaveBeenCalledTimes(1);
    expect(consoleLogSpy).toHaveBeenCalledWith('Загрузка успешна:', mockSaving);
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  test('должен обработать ошибку загрузки и вывести её в консоль', async () => {
    const mockError = new Error('Ошибка сети');
    GameSavingLoader.load.mockRejectedValue(mockError);

    await run();

    expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
    expect(consoleErrorSpy).toHaveBeenCalledWith('Ошибка загрузки:', mockError);
    expect(consoleLogSpy).not.toHaveBeenCalled();
  });
});