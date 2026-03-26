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

// Facade
class HomeTheaterFacade {
  constructor(
    private lights: Lights,
    private amp: Amplifier,
    private projector: Projector,
    private player: StreamingPlayer,
  ) {}

  watchMovie(movie: string) {
    console.log("[HomeTheater] 準備開始看電影...");
    this.lights.dim();
    this.amp.on();
    this.amp.setVolume(20);
    this.projector.on();
    this.player.on();
    this.player.play(movie);
  }

  endMovie() {
    console.log("[HomeTheater] 結束電影...");
    this.player.stop();
    this.projector.off();
    this.amp.off();
    this.lights.on();
  }
}

const theater = new HomeTheaterFacade(
  new Lights(),
  new Amplifier(),
  new Projector(),
  new StreamingPlayer(),
);

theater.watchMovie("星際效應");
console.log("\n--- 電影結束 ---\n");
theater.endMovie();
