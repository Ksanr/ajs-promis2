import read from './reader';
import json from './parser';
import GameSaving from './GameSaving';

export default class GameSavingLoader {
  static async load() {
    try {
      const buffer = await read();
      const jsonString = await json(buffer);
      const parsed = JSON.parse(jsonString);
      return new GameSaving(parsed);
    } catch (error) {
      throw error; // пробрасываем ошибку дальше, чтобы её можно было обработать в вызывающем коде
    }
  }
}