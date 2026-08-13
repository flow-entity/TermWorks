// 配置形状，对应 %APPDATA%/pi-ui/config.json。
export interface ShellProfile {
  name: string;
  command: string;
  args: string[];
}

export interface Settings {
  theme: 'dark' | 'light';
  fontFamily: string;
  fontSize: number;
  shells: ShellProfile[];
  defaultShell: string;
  defaultCommand: string | null;
  lastWorkspace: string | null;
}
