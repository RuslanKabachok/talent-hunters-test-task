import { useState } from 'react';

function RequestForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState({});

    function validate() {
        const newErrors = {};
        if (!title.trim()) newErrors.title = "Назва обов'язкова";
        if (!description.trim()) newErrors.description = "Опис обов'язковий";
        return newErrors;
    }

    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onAdd(title, description);
        setTitle('');
        setDescription('');
        setErrors({});
    }

    return (
        <div className="form-container">
            <h2>Нова заявка</h2>
            <form onSubmit={handleSubmit}>

                <div className="field">
                    <label>Назва</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Введіть назву заявки"
                    />
                    {errors.title && <span className="error">{errors.title}</span>}
                </div>

                <div className="field">
                    <label>Опис</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Введіть опис заявки"
                        rows={4}
                    />
                    {errors.description && <span className="error">{errors.description}</span>}
                </div>

                <button type="submit">Створити заявку</button>
            </form>
        </div>
    );
}

export default RequestForm;