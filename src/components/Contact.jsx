import React, { useState } from 'react'

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })

    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="section contact-clean">
      <div className="container">
         <h2 className="section-title">Let’s connect</h2>
        {/* Header */}
        <div className="contact-clean-head">
         
          <p>
            Have a project, opportunity, or something interesting in mind?  
            Drop a message — I’ll read every one.
          </p>
        </div>

        {/* Form */}
        <form className="contact-clean-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="What would you like to talk about?"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary">
            Send message
          </button>

          {sent && (
            <span className="contact-success">
              Message sent — I’ll get back to you soon.
            </span>
          )}
        </form>

      </div>
    </section>
  )
}

export default Contact
