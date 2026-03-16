import { paths } from "./models";

export type Path = keyof paths;
export type PathMethod<T extends Path> = keyof paths[T];
export type RequestParams<
  P extends Path,
  M extends PathMethod<P>
> = paths[P][M] extends { parameters: any }
  ? paths[P][M]["parameters"]
  : undefined;
export type PathVariable<
  P extends Path,
  M extends PathMethod<P>
> = paths[P][M] extends { path: any } ? paths[P][M]["path"] : undefined;
export type RequestBody<
  P extends Path,
  M extends PathMethod<P>
> = paths[P][M] extends { requestBody: any }
  ? paths[P][M]["requestBody"]
  : undefined;
export type ResponseType<
  P extends Path,
  M extends PathMethod<P>
> = paths[P][M] extends { reponses: { 200: { schema: { [x: string]: any } } } }
  ? paths[P][M]["reponses"][200]["schema"]
  : undefined;
