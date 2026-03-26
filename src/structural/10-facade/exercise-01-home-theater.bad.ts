export {};

class Lights {
  dim() {
    console.log("[Lights] 燈光調暗");
  }
  on() {
    console.log("[Lights] 燈光全開");
  }
}

class Amplifier {
  on() {
    console.log("[Amplifier] 音響開機");
  }
  off() {
    console.log("[Amplifier] 音響關機");
  }
  setVolume(v: number) {
    console.log(`[Amplifier] 音量設為 ${v}`);
  }
}

class Projector {
  on() {
    console.log("[Projector] 投影機開機");
  }
  off() {
    console.log("[Projector] 投影機關機");
  }
}

class StreamingPlayer {
  on() {
    console.log("[Player] 播放器開機");
  }
  play(movie: string) {
    console.log(`[Player] 播放: ${movie}`);
  }
  stop() {
    console.log("[Player] 停止播放");
  }
}

// 問題：呼叫端要知道每個子系統的細節，順序也容易出錯
const lights = new Lights();
const amp = new Amplifier();
const projector = new Projector();
const player = new StreamingPlayer();

// 開始看電影
lights.dim();
amp.on();
amp.setVolume(20);
projector.on();
player.on();
player.play("星際效應");

console.log("\n--- 電影結束 ---\n");

// 結束看電影
player.stop();
projector.off();
amp.off();
lights.on();

console.log("\nTODO: 用 Facade 封裝「看電影」和「結束電影」的操作流程。\n");
