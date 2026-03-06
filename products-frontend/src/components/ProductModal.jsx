import React, { useEffect, useState } from "react";

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (!open) return;
    setName(initialProduct?.name ?? "");
    setCategory(initialProduct?.category ?? "");
    setDescription(initialProduct?.description ?? "");
    setPrice(initialProduct?.price != null ? String(initialProduct.price) : "");
    setStock(initialProduct?.stock != null ? String(initialProduct.stock) : "");
  }, [open, initialProduct]);

  if (!open) return null;

  const title = mode === "edit" ? "Редактирование товара" : "Создание товара";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) { alert("Введите название"); return; }
    if (!category.trim()) { alert("Введите категорию"); return; }
    if (!Number(price) || Number(price) < 0) { alert("Введите корректную цену"); return; }
    if (!Number(stock) || Number(stock) < 0) { alert("Введите корректное количество"); return; }
    onSubmit({
      id: initialProduct?.id,
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      price: Number(price),
      stock: Number(stock),
    });
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__title">{title}</div>
          <button className="iconBtn" onClick={onClose}>✕</button>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label className="label">
            Название
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Например, Ноутбук" autoFocus />
          </label>
          <label className="label">
            Категория
            <input className="input" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Например, Электроника" />
          </label>
          <label className="label">
            Описание
            <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Краткое описание товара" />
          </label>
          <label className="label">
            Цена (руб.)
            <input className="input" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Например, 10000" inputMode="numeric" />
          </label>
          <label className="label">
            Количество на складе
            <input className="input" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Например, 5" inputMode="numeric" />
          </label>
          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn btn--primary">
              {mode === "edit" ? "Сохранить" : "Создать"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}