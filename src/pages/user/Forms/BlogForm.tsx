import { useState } from "react";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useFormik } from "formik";
import { storeCategory } from "../../../core/services/category.service";
import Button from "../../../components/common/Button";
import Model from "../../../components/common/Model";
import InputError from "../../../components/common/Form/InputError";
import TextInput from "../../../components/common/Form/TextInput";
import InputLabel from "../../../components/common/Form/InputLabel";

interface BlogFormProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const BlogForm = ({ isOpen, onClose }: BlogFormProps) => {
  const [openCategoryModel, setOpenCategoryModel] = useState(false);
  const initialValues = {
    name: "",
    slug: "",
    status: 0,
  };
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    slug: Yup.string().required("Slug is required"),
  });

  const onOpenCategoryModel = () => {
    setOpenCategoryModel(true);
  };

  const onCloseCategoryModel = () => {
    setOpenCategoryModel(false);
    onSave.resetForm();
  };

  const onSave = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      console.log(values);
      const { success, message } = await storeCategory(values);
      if (success) {
        toast.success(message);
        onCloseCategoryModel();
      }
    },
  });
  return (
    <>
      <Button variant="primary" onClick={onOpenCategoryModel}>
        Add Category
      </Button>
      <Model
        title="Category Details"
        isOpen={openCategoryModel}
        onClose={onCloseCategoryModel}
        onAccept={onSave.handleSubmit}
        className="min-w-[28rem]"
      >
        <form>
          <div className="mb-3">
            <InputLabel htmlFor="name" label="Name" required={true} />
            <TextInput
              name="name"
              placeholder="Name"
              value={onSave.values.name}
              onChange={onSave.handleChange}
              onBlur={onSave.handleBlur}
            />
            <InputError
              show={(onSave.touched.name && onSave.errors.name) ?? ""}
              message={onSave.errors.name}
              className="mt-1"
            />
          </div>
          <div className="mb-3">
            <InputLabel htmlFor="slug" label="Slug" required={true} />
            <TextInput
              name="slug"
              placeholder="Slug"
              value={onSave.values.slug}
              onChange={onSave.handleChange}
              onBlur={onSave.handleBlur}
            />
            <InputError
              show={(onSave.touched.slug && onSave.errors.slug) ?? ""}
              message={onSave.errors.slug}
              className="mt-1"
            />
          </div>
        </form>
      </Model>
    </>
  );
};

export default BlogForm;
