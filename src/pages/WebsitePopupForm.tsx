"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import styles from "./WebsitePopupForm.module.css";

export default function WebsitePopupForm() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    phoneNo: "",
    service: "",
    city: "",
    referenceFrom: "popup",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  // Open once per visit, after the visitor has had time to read the page
  useEffect(() => {
    if (sessionStorage.getItem("nncPopupShown")) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem("nncPopupShown", "1");
      setShow(true);
    }, 25000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "phoneNo") {
      const numeric = value.replace(/\D/g, "");
      if (numeric.length <= 10) {
        setFormData((p) => ({ ...p, [name]: numeric }));
      }
      return;
    }

    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^[6-9]\d{9}$/.test(formData.phoneNo))
      newErrors.phoneNo = "Invalid phone number";
    if (!formData.service) newErrors.service = "Select a service";
    if (!formData.city.trim()) newErrors.city = "City is required";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    if (sending) return;
    setErrors({});
    setSending(true);
    setSendFailed(false);

    try {
      await axios.post("/api/enquiries", {
        ...formData,
        companyName: formData.companyName.trim() || "Not provided",
        sourceDomain: "nakshatra.in",
      });

      setShow(false);
      router.push("/thankyou");
    } catch (err) {
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  if (!show) return null;

  return (
    <div className={styles.popupOverlay}>
      <div className={styles.popupBox}>
        <button
          className={styles.popupClose}
          onClick={() => setShow(false)}
          type="button"
          aria-label="Close"
        >
          ×
        </button>

        <h4 className={styles.popupTitle}>Let’s Collaborate</h4>
        <p className={styles.popupSubtitle}>
          Tell us about your project
        </p>

        <form onSubmit={handleSubmit}>
          <input
            className={`form-control ${styles.popupInput}`}
            name="name"
            placeholder="Name *"
            onChange={handleChange}
          />
          {errors.name && <small className="text-danger">{errors.name}</small>}

         

          <input
            className={`form-control ${styles.popupInput}`}
            name="phoneNo"
            placeholder="Phone Number *"
            onChange={handleChange}
          />
          {errors.phoneNo && (
            <small className="text-danger">{errors.phoneNo}</small>
          )}

          <input
            className={`form-control ${styles.popupInput}`}
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
          />

          <select
            className={`form-control ${styles.popupInput}`}
            name="service"
            onChange={handleChange}
          >
            <option value="">Select Service *</option>
            <option>Web Development</option>
            <option>App Development</option>
            <option>Digital Marketing</option>
            <option>Corporate Video</option>
            <option>2D Animations</option>
          </select>
          {errors.service && (
            <small className="text-danger">{errors.service}</small>
          )}

           <input
            className={`form-control ${styles.popupInput}`}
            name="companyName"
            placeholder="Company Name (optional)"
            onChange={handleChange}
          />
          {errors.companyName && (
            <small className="text-danger">{errors.companyName}</small>
          )}
          
          <input
            className={`form-control ${styles.popupInput}`}
            name="city"
            placeholder="City *"
            onChange={handleChange}
          />
          {errors.city && (
            <small className="text-danger">{errors.city}</small>
          )}

          {sendFailed && (
            <small className="text-danger d-block" role="alert">
          <>
            Sorry, we could not send your enquiry. Please call or WhatsApp us on{" "}
            <a href="tel:+919900566466">+91 99005 66466</a>.
          </>
            </small>
          )}

          <button
            type="submit"
            disabled={sending}
            className={`btn btn-dark ${styles.popupSubmit}`}
          >
            {sending ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
