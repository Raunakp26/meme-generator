import React, { useState,createRef } from 'react';
import Button from 'react-bootstrap/esm/Button';
import Text from '../components/text';
import { useSearchParams } from 'react-router-dom';
import {exportComponentAsJPEG} from 'react-component-export-image'
import { toJpeg } from 'html-to-image';
const EditPage = () => {
  const [params] = useSearchParams();
  const [count, setCount] = useState(0);
  const memeRef=createRef()
  const addText = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <div ref={memeRef} className='meme mt-5 mt-5 '>
        <img src={params.get('url')} width="250px" />
        {Array(count).fill(0).map((e, i) => <Text key={i} />)}
      </div>
      <div>
        <Button onClick={addText}>Add Text</Button>
       
       <Button
  variant="success"
  onClick={() => {
    if (memeRef.current) {
      toJpeg(memeRef.current)
        .then((dataUrl) => {
          const link = document.createElement('a');
          link.download = 'meme.jpeg';
          link.href = dataUrl;
          link.click();
        });
    }
  }}
>
  Save
</Button>
      </div>
    </div>
  );
};

export default EditPage;