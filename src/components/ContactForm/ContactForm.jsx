import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as yup from 'yup';
import styles from './ContactForm.module.css';

const schema = yup.object({
  name: yup.string().min(3).max(50).required(),
  number: yup.string().min(3).max(50).required(),
});

const ContactForm = ({ onAdd }) => (
  <Formik
    initialValues={{ name: '', number: '' }}
    validationSchema={schema}
    onSubmit={(values, actions) => {
      onAdd(values);
      actions.resetForm();
    }}
  >
    <Form className={styles.form}>
      <label>Name</label>
      <Field name="name" className={styles.input} />
      <ErrorMessage name="name" component="div" className={styles.error} />

      <label>Number</label>
      <Field name="number" className={styles.input} />
      <ErrorMessage name="number" component="div" className={styles.error} />

      <button type="submit" className={styles.button}>
        Add
      </button>
    </Form>
  </Formik>
);

export default ContactForm;
