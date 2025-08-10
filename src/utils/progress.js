export function getDateKey(){
  const today = new Date();
  return today.toISOString().split('T')[0]; // YYYY-MM-DD
}

export function loadTodayProgress(){
  const key = `kido_progress_${getDateKey()}`;
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') || { minutes:0, activities:{} };
  } catch(e){
    return { minutes:0, activities:{} };
  }
}

export function saveTodayProgress(obj){
  const key = `kido_progress_${getDateKey()}`;
  localStorage.setItem(key, JSON.stringify(obj));
}
