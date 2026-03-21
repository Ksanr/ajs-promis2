import GameSavingLoader from './js/GameSavingLoader';

export async function run() {
  try {
    const saving = await GameSavingLoader.load();
    console.log('Загрузка успешна:', saving);
  } catch (error) {
    console.error('Ошибка загрузки:', error);
  }
}

// Автоматический запуск при импорте
run();