import React from 'react';

interface AdBanner160x300Props {
  className?: string;
  showLabel?: boolean;
}

export const AdBanner160x300: React.FC<AdBanner160x300Props> = ({
  className = '',
  showLabel = true
}) => {
  const adHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            background: transparent;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 160px;
            height: 300px;
            overflow: hidden;
          }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key' : '1dc8feb0e6e555f9e9a6e343a5e5cc72',
            'format' : 'iframe',
            'height' : 300,
            'width' : 160,
            'params' : {}
          };
        </script>
        <script type="text/javascript" src="https://bicea.org/22/1dc8feb0e6e555f9e9a6e343a5e5cc72"></script>
      </body>
    </html>
  `;

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {showLabel && (
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">
          Advertisement
        </span>
      )}
      <div className="w-[160px] h-[300px] bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden shadow-lg flex items-center justify-center">
        <iframe
          title="Sponsored Ad 160x300"
          srcDoc={adHtml}
          width="160"
          height="300"
          style={{ width: '160px', height: '300px', border: 'none', overflow: 'hidden' }}
          scrolling="no"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
        />
      </div>
    </div>
  );
};
