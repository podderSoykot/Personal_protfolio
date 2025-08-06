"use server"

export async function submitContactForm(prevState: any, formData: FormData) {
  await new Promise((resolve) => setTimeout(resolve, 1500)) // Simulate network delay

  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  if (!name || !email || !message) {
    return { success: false, message: "Please fill in all fields." }
  }

  // In a real application, you would send this data to an email service (e.g., SendGrid, Resend)
  // or save it to a database.
  console.log("Contact Form Submission:")
  console.log(`Name: ${name}`)
  console.log(`Email: ${email}`)
  console.log(`Message: ${message}`)

  return { success: true, message: "Your message has been sent successfully!" }
}
