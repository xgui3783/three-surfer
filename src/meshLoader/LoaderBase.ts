import { BufferGeometry } from 'three'

export interface IMeshLoader<T> {
  load(arg: T): Promise<BufferGeometry>
}