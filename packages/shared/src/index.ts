export { z } from "zod";
export {
  ContactArchiveRecordSchema,
  ContactRequestSchema,
  type ContactArchiveRecord,
  type ContactRequest,
} from "./schemas/contact.js";
export {
  ProjectCreateSchema,
  ProjectRecordSchema,
  ProjectUpdateSchema,
  type ProjectCreate,
  type ProjectRecord,
  type ProjectUpdate,
} from "./schemas/project.js";
export {
  TestimonialCreateSchema,
  TestimonialRecordSchema,
  TestimonialUpdateSchema,
  type TestimonialCreate,
  type TestimonialRecord,
  type TestimonialUpdate,
} from "./schemas/testimonial.js";
export { additionalCapability, services, type Service } from "./content/services.js";
export { coreValues, type CoreValue } from "./content/core-values.js";
