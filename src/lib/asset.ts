/* Thêm đường dẫn gốc cho file trong public (thẻ img không tự thêm như Link). */
export const asset = (path: string) =>
  path.startsWith('/') ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}` : path;
