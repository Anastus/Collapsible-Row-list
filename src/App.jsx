import { useState } from 'react';

const items = [
  { id: 1, title: 'Item 1', details: 'Details about item 1' },
  { id: 2, title: 'Item 2', details: 'Details about item 2' },
  { id: 3, title: 'Item 3', details: 'Details about item 3' },
];

export default function App() {
  const [openId, setOpenId] = useState(null);

  function toggle(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div style={{ padding: 20 }}>
      <h3>Collapsible Row List</h3>

      {items.map((item) => (
        <div key={item.id}>
          <div
            style={{
              cursor: 'pointer',
              padding: 10,
              border: '1px solid gray',
              marginTop: 5,
            }}
            onClick={() => toggle(item.id)}
          >
            {item.title}
          </div>

          {openId === item.id && (
            <div style={{ paddingLeft: 20, color: 'gray' }}>{item.details}</div>
          )}
        </div>
      ))}
    </div>
  );
}
