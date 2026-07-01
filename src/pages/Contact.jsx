import emailjs from "@emailjs/browser";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function Contact() {
  const initialValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),

    subject: Yup.string().required("Subject is required"),

    message: Yup.string()
      .min(10, "Message should be at least 10 characters")
      .required("Message is required"),
  });

  const sendEmail = (values, { resetForm, setSubmitting }) => {
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        values,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        alert("✅ Message sent successfully!");
        resetForm();
      })
      .catch((error) => {
        console.error(error);
        alert("❌ Failed to send message.");
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Contact Me
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="bg-slate-900 rounded-2xl p-8 shadow-xl">

            <h2 className="text-3xl font-bold mb-5">
              Let's Work Together
            </h2>

            <p className="text-gray-300 leading-7 mb-8">
              Feel free to contact me for freelance projects,
              internships, collaborations, or professional opportunities.
            </p>

            <div className="space-y-4">

              <div>
                <h3 className="font-semibold text-lg">📞 Phone</h3>
                <p className="text-gray-400">
                  +91 5684235915
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">📧 Email</h3>
                <p className="text-gray-400">
                  krish@3355.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">📍 Location</h3>
                <p className="text-gray-400">
                  Gujarat, India
                </p>
              </div>

            </div>
          </div>

          {/* Right Side */}

          <div className="bg-slate-900 rounded-2xl p-8 shadow-xl">

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={sendEmail}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-5">

                  <div>
                    <Field
                      name="name"
                      placeholder="Your Name"
                      className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-cyan-400"
                    />
                    <ErrorMessage
                      name="name"
                      component="p"
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <Field
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-cyan-400"
                    />
                    <ErrorMessage
                      name="email"
                      component="p"
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <Field
                      name="subject"
                      placeholder="Subject"
                      className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-cyan-400"
                    />
                    <ErrorMessage
                      name="subject"
                      component="p"
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <Field
                      as="textarea"
                      name="message"
                      rows="6"
                      placeholder="Write your message..."
                      className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-cyan-400 resize-none"
                    />
                    <ErrorMessage
                      name="message"
                      component="p"
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 py-3 rounded-lg font-semibold text-lg disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>

                </Form>
              )}
            </Formik>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;