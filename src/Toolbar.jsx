import AlertButton from './AlertButton';

function Toolbar() {
  const buttons = [
    { id: 1, message: 'Downloading!', children: 'Download File' },
    { id: 2, message: 'Sharing!', children: 'Share Document' },
    { id: 3, message: 'Uploading!', children: 'Upload File' },
    { id: 4, message: 'Printing!', children: 'Print Document' },
  ];

  return (
    <div className="toolbar">
      {buttons.map((button) => (
        <AlertButton key={button.id} message={button.message}>
          {button.children}
        </AlertButton>
      ))}
    </div>
  );
}

export default Toolbar;
