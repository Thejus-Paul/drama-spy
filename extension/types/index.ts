// This file is auto-generated from Valibot schemas. Do not edit manually.
import type { InferOutput } from "valibot";
import type { DramaIndexSchema } from "../entrypoints/apis/dramas/schemas/DramaIndexSchema";
import type { DramaShowSchema } from "../entrypoints/apis/dramas/schemas/DramaShowSchema";
import type { ErrorSchema } from "../entrypoints/apis/dramas/schemas/ErrorSchema";
import type { SuccessSchema } from "../entrypoints/apis/dramas/schemas/SuccessSchema";
export { WatchStatusEnum } from "./WatchStatusEnum";
export { StatusEnum } from "./StatusEnum";
export { AiringStatusEnum } from "./AiringStatusEnum";

export type DramaIndex = InferOutput<typeof DramaIndexSchema>;
export type DramaShow = InferOutput<typeof DramaShowSchema>;
export type Error = InferOutput<typeof ErrorSchema>;
export type Success = InferOutput<typeof SuccessSchema>;
