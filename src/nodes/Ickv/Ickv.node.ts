import { IckvGeneratedNode } from './Ickv.generated.node';
import { resourceProperties } from './resources';

/** Handwritten node: metadata and connection settings come from the generated base class. */
export class Ickv extends IckvGeneratedNode {
	constructor() {
		super(resourceProperties);
	}
}
