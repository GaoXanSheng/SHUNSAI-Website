// BASE_URL 在部分版本不带尾斜杠，统一补上，避免拼成 /docsdocs/。
export const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
