import React from 'react';
import Students from './Component/Students';
import './App.css';

function App() {
  return (
    <div>
      <Students name="Nguyễn Thanh Nhật" className="26SPIT3" hobby="Ngủ, Chơi game với team và Nấu Ăn" age={17} />
      <Students name="Lý Tấn Phát" className="26SPIT3" hobby="Anime(Manga)" age={17} />
      <Students name="Nguyễn Hoàng Cát Tường" className="26SPIT3" hobby="Chơi game(Đọc Manga, Nghe Music)" age={17} />
      <Students name="Ngô Minh Tâm(Tân)" className="26SPIT3" hobby="Chơi game(Minecraft, PUBG)" age={17} />
    </div>
  );
}

export default App;
