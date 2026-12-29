
import { useState } from "react";

const initialForm = {
  title: "",
  course: "",
  deadline: "",
  priority: "Sedang",
};

function TaskForm({ onAddTask, onParseTask }) {
  const [formData, setFormData] = useState(initialForm);
  const [aiDescription, setAiDescription] = useState("");
  const [aiError, setAiError] = useState("");
  const [aiNotice, setAiNotice] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleGenerateWithAI() {
    setAiError("");
    setAiNotice("");

    if (!aiDescription.trim()) {
      setAiError("Deskripsi tugas harus diisi terlebih dahulu.");
      return;
    }

    setIsParsing(true);

    try {
      const result = await onParseTask(aiDescription.trim());

      setFormData({
        title: result.title || "",
        course: result.course || "",
        deadline: result.deadline || "",
        priority: ["Rendah", "Sedang", "Tinggi"].includes(
          result.priority
        )
          ? result.priority
          : "Sedang",
      });

      setSubmitError("");
      setAiNotice(
        "Draf berhasil dibuat. Periksa dan lengkapi informasi sebelum menyimpan."
      );
    } catch (error) {
      setAiError(error.message || "Gagal membuat draf menggunakan AI.");
    } finally {
      setIsParsing(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitError("");
    setIsSubmitting(true);

    try {
      await onAddTask({
        title: formData.title.trim(),
        course: formData.course.trim(),
        deadline: formData.deadline,
        priority: formData.priority,
      });

      setFormData(initialForm);
      setAiDescription("");
      setAiNotice("");
      setAiError("");
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="form-card">
      <div className="section-heading form-heading">
        <div>
          <h2>Tambah Tugas</h2>
          <p>Catat tugas kuliah yang baru.</p>
        </div>

        <span className="form-heading-icon">＋</span>
      </div>

      <section className="ai-generator">
        <div className="ai-generator-heading">
          <h3>✨ Buat Tugas dengan AI</h3>
          <p>
            Jelaskan tugas kuliahmu, biarkan AI membantu
            mengisi formulir.
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="ai-description">
            Deskripsi Tugas
          </label>

          <textarea
            id="ai-description"
            value={aiDescription}
            onChange={(event) =>
              setAiDescription(event.target.value)
            }
            placeholder="Contoh: Buat laporan praktikum Basis Data, dikumpulkan tanggal 15 Januari 2027, prioritas tinggi."
            maxLength={1000}
            rows={4}
          />
        </div>

        {aiError && (
          <p className="form-error" role="alert">
            {aiError}
          </p>
        )}

        {aiNotice && (
          <p className="ai-notice" role="status">
            {aiNotice}
          </p>
        )}

        <button
          type="button"
          className="primary-button ai-button"
          onClick={handleGenerateWithAI}
          disabled={isParsing || isSubmitting}
        >
          {isParsing ? "AI sedang memproses..." : "✨ Buat dengan AI"}
        </button>
      </section>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Nama Tugas</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Contoh: Laporan praktikum"
            value={formData.title}
            onChange={handleChange}
            minLength={3}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Mata Kuliah</label>
          <input
            id="course"
            name="course"
            type="text"
            placeholder="Contoh: Pemrograman Web"
            value={formData.course}
            onChange={handleChange}
            minLength={2}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="deadline">Deadline</label>
          <input
            id="deadline"
            name="deadline"
            type="date"
            value={formData.deadline}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Prioritas</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Rendah">Rendah</option>
            <option value="Sedang">Sedang</option>
            <option value="Tinggi">Tinggi</option>
          </select>
        </div>

        {submitError && (
          <p className="form-error" role="alert">
            {submitError}
          </p>
        )}

        <button
          className="primary-button"
          type="submit"
          disabled={isSubmitting || isParsing}
        >
          {isSubmitting ? "Menyimpan..." : "＋ Tambah Tugas"}
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
