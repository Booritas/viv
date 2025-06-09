import { getDecoder, addDecoder } from 'geotiff';
import LZWDecoder from './lzw-decoder';
import JP2KDecoder from './jp2k-decoder';

addDecoder(5, () => LZWDecoder);
addDecoder(33003, () => JP2KDecoder);

const worker: Worker = self as any;

worker.addEventListener('message', async e => {
  const { id, fileDirectory, buffer } = e.data;
  const decoder = await getDecoder(fileDirectory);
  const decoded = await decoder.decode(fileDirectory, buffer);
  worker.postMessage({ decoded, id }, [decoded]);
});
