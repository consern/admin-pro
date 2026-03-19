<template>
  <div class="login-box">
    <div class="bg-network bg-network-left">
      <span aria-hidden="true" class="network-line network-line-a"></span>
      <span aria-hidden="true" class="network-line network-line-b"></span>
      <span aria-hidden="true" class="network-node network-node-a"></span>
      <span aria-hidden="true" class="network-node network-node-b"></span>
      <span aria-hidden="true" class="network-node network-node-c"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </div>
    <div class="bg-panel bg-panel-left">
      <div class="bg-chart">
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </div>
      <div class="bg-card">
        <p>Traffic Matrix</p>
        <strong>128.4K</strong>
        <span>Hourly event throughput</span>
      </div>
    </div>
    <div class="login-shell">
      <section class="brand-panel">
        <p class="eyebrow">Admin Pro</p>
        <h1>企业中后台管理系统</h1>
        <p class="brand-copy">统一管理业务、权限与数据流转，让看板、告警与操作入口集中在同一套控制台中。</p>
        <div class="status-strip">
          <span aria-hidden="true" class="status-dot"></span>
          <span>Core Services Online</span>
        </div>
        <div class="brand-metrics">
          <div class="metric-card">
            <span class="metric-value">99.98%</span>
            <span class="metric-label">核心服务可用性</span>
          </div>
          <div class="metric-card">
            <span class="metric-value">14</span>
            <span class="metric-label">实时业务监控面板</span>
          </div>
        </div>
        <div class="signal-board">
          <div class="signal-head">
            <span>System Signals</span>
            <span>LIVE</span>
          </div>
          <div class="signal-grid">
            <span>AUTH</span>
            <span>DATA</span>
            <span>FLOW</span>
            <span>OPS</span>
          </div>
        </div>
      </section>
      <section class="login-form">
        <div class="form-header">
          <p class="form-tag">SIGN IN</p>
          <h2>欢迎回来</h2>
          <p class="form-copy">请输入账号信息进入工作台。</p>
        </div>
        <el-form :model="userInfo" :rules="rules" class="login-info" label-position="top">
          <el-form-item label="用户名" prop="username">
            <el-input v-model="userInfo.username" type="text" :prefix-icon="User" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input
              v-model="userInfo.password"
              type="password"
              :prefix-icon="Lock"
              placeholder="请输入密码"
              show-password
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" class="login-button" @click="userLogin">进入系统</el-button>
          </el-form-item>
        </el-form>
      </section>
    </div>
    <div class="bg-panel bg-panel-right">
      <div class="bg-ring"></div>
      <div class="bg-card">
        <p>Node Cluster</p>
        <strong>08</strong>
        <span>Regions in active sync</span>
      </div>
    </div>
    <div class="bg-network bg-network-right">
      <span aria-hidden="true" class="network-line network-line-a"></span>
      <span aria-hidden="true" class="network-line network-line-b"></span>
      <span aria-hidden="true" class="network-node network-node-a"></span>
      <span aria-hidden="true" class="network-node network-node-b"></span>
      <span aria-hidden="true" class="network-node network-node-c"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Lock, User } from '@element-plus/icons-vue';
import { reactive } from 'vue';
import { useRouter } from 'vue-router';

import { useUserStore } from '@/store/user';

const useStore = useUserStore();
const router = useRouter();
const userInfo = reactive({
  username: '',
  password: ''
});
const rules = reactive({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
});

function userLogin() {
  useStore.storeUserLogin(userInfo).then(() => {
    router.push('/');
  });
}
</script>

<style lang="less" scoped>
.login-box {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  height: 100dvh;
  padding: 24px 32px;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgb(56 189 248 / 12%), transparent 28%),
    radial-gradient(circle at right 20%, rgb(16 185 129 / 10%), transparent 24%),
    linear-gradient(135deg, #eff4fb 0%, #f7f9fc 50%, #edf3f8 100%);

  &::before,
  &::after {
    position: absolute;
    inset: auto;
    border-radius: 999px;
    content: '';
    pointer-events: none;
    filter: blur(8px);
  }

  &::before {
    top: 8%;
    left: 6%;
    width: 420px;
    height: 420px;
    background: radial-gradient(circle, rgb(14 165 233 / 16%) 0%, transparent 66%);
    animation: orbit-float 16s ease-in-out infinite;
  }

  &::after {
    right: 4%;
    bottom: 6%;
    width: 360px;
    height: 360px;
    background: radial-gradient(circle, rgb(16 185 129 / 14%) 0%, transparent 68%);
    animation: orbit-float 18s ease-in-out infinite reverse;
  }

  .login-shell {
    z-index: 2;
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.02fr);
    width: min(960px, calc(100vw - 16rem));
    max-height: 100%;
    overflow: hidden;
    border: 1px solid rgb(255 255 255 / 65%);
    border-radius: 28px;
    background: rgb(255 255 255 / 78%);
    box-shadow:
      0 28px 80px rgb(15 23 42 / 10%),
      inset 0 1px 0 rgb(255 255 255 / 75%);
    backdrop-filter: blur(18px);
  }

  .bg-panel {
    position: absolute;
    top: 50%;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 22px;
    width: 240px;
    transform: translateY(-50%);
    pointer-events: none;
    opacity: 0.9;
  }

  .bg-network {
    position: absolute;
    top: 50%;
    z-index: 0;
    width: 320px;
    height: 420px;
    transform: translateY(-50%);
    pointer-events: none;
    opacity: 0.72;

    &::before,
    &::after {
      position: absolute;
      content: '';
    }

    &::before {
      inset: 18% 12% auto auto;
      width: 180px;
      height: 1px;
      background: linear-gradient(90deg, rgb(14 165 233 / 0%), rgb(14 165 233 / 26%), rgb(14 165 233 / 0%));
      transform: rotate(-28deg);
    }

    &::after {
      inset: auto auto 18% 8%;
      width: 210px;
      height: 1px;
      background: linear-gradient(90deg, rgb(16 185 129 / 0%), rgb(16 185 129 / 22%), rgb(16 185 129 / 0%));
      transform: rotate(22deg);
    }
  }

  .bg-network-left {
    left: 1%;
  }

  .bg-network-right {
    right: 1%;
    transform: translateY(-50%) scaleX(-1);
  }

  .bg-network span {
    position: absolute;
    border-radius: 999px;
    background: radial-gradient(circle, rgb(255 255 255 / 95%) 0%, rgb(56 189 248 / 50%) 35%, rgb(56 189 248 / 0%) 72%);
    box-shadow: 0 0 18px rgb(56 189 248 / 18%);
    animation: particle-drift 8s ease-in-out infinite;

    &:nth-child(1) {
      top: 18%;
      left: 20%;
      width: 14px;
      height: 14px;
      animation-delay: 0.2s;
    }

    &:nth-child(2) {
      top: 48%;
      left: 62%;
      width: 10px;
      height: 10px;
      animation-delay: 1.8s;
    }

    &:nth-child(3) {
      bottom: 14%;
      left: 28%;
      width: 18px;
      height: 18px;
      animation-delay: 3.1s;
    }
  }

  .network-line {
    position: absolute;
    overflow: hidden;
    height: 1px;
    background: linear-gradient(
      90deg,
      rgb(14 165 233 / 0%),
      rgb(14 165 233 / 20%),
      rgb(16 185 129 / 18%),
      rgb(14 165 233 / 0%)
    );

    &::after {
      position: absolute;
      top: -1px;
      left: -18%;
      width: 22%;
      height: 3px;
      border-radius: 999px;
      background: linear-gradient(90deg, rgb(255 255 255 / 0%), rgb(125 211 252 / 0.95), rgb(255 255 255 / 0%));
      box-shadow: 0 0 18px rgb(125 211 252 / 42%);
      content: '';
      animation: pulse-flow 4.8s linear infinite;
    }
  }

  .network-line-a {
    top: 24%;
    left: 16%;
    width: 188px;
    transform: rotate(18deg);
  }

  .network-line-b {
    top: 58%;
    left: 24%;
    width: 168px;
    transform: rotate(-26deg);

    &::after {
      animation-delay: 1.3s;
    }
  }

  .network-node {
    position: absolute;
    width: 10px;
    height: 10px;
    border: 2px solid rgb(125 211 252 / 68%);
    border-radius: 999px;
    background: rgb(255 255 255 / 82%);
    box-shadow:
      0 0 0 6px rgb(14 165 233 / 8%),
      0 0 16px rgb(56 189 248 / 24%);
    animation: node-pulse 3.6s ease-in-out infinite;
  }

  .network-node-a {
    top: 19%;
    left: 12%;
  }

  .network-node-b {
    top: 46%;
    left: 68%;
    animation-delay: 0.8s;
  }

  .network-node-c {
    bottom: 18%;
    left: 22%;
    animation-delay: 1.4s;
  }

  .bg-panel-left {
    left: 6%;
    align-items: flex-start;
  }

  .bg-panel-right {
    right: 5%;
    align-items: flex-end;
  }

  .bg-chart {
    position: relative;
    display: flex;
    align-items: end;
    gap: 18px;
    width: 190px;
    height: 250px;
    padding: 20px 22px;
    border: 1px solid rgb(148 163 184 / 10%);
    border-radius: 28px;
    background: linear-gradient(180deg, rgb(255 255 255 / 28%) 0%, rgb(255 255 255 / 10%) 100%);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 40%),
      0 18px 40px rgb(14 165 233 / 8%);
    backdrop-filter: blur(10px);

    &::before {
      position: absolute;
      inset: 22px 18px;
      border-radius: 20px;
      background:
        linear-gradient(rgb(14 165 233 / 0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgb(14 165 233 / 0.08) 1px, transparent 1px);
      background-size:
        100% 44px,
        38px 100%;
      content: '';
    }
  }

  .bg-chart span {
    position: relative;
    z-index: 1;
    display: block;
    width: 24px;
    border-radius: 16px 16px 10px 10px;
    background: linear-gradient(180deg, rgb(56 189 248 / 0.2) 0%, rgb(2 132 199 / 0.55) 100%);
    box-shadow: 0 0 24px rgb(56 189 248 / 16%);
    animation: bar-rise 5.4s ease-in-out infinite;

    &:nth-child(1) {
      height: 34%;
      animation-delay: 0.1s;
    }

    &:nth-child(2) {
      height: 68%;
      animation-delay: 0.5s;
    }

    &:nth-child(3) {
      height: 52%;
      animation-delay: 0.9s;
    }

    &:nth-child(4) {
      height: 82%;
      animation-delay: 1.3s;
    }
  }

  .bg-card {
    min-width: 190px;
    padding: 18px 20px;
    border: 1px solid rgb(148 163 184 / 10%);
    border-radius: 20px;
    background: linear-gradient(180deg, rgb(255 255 255 / 44%) 0%, rgb(255 255 255 / 18%) 100%);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 46%),
      0 18px 36px rgb(15 23 42 / 8%);
    color: #475569;
    backdrop-filter: blur(12px);
    animation: panel-float 10s ease-in-out infinite;
  }

  .bg-card p,
  .bg-card span {
    margin: 0;
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .bg-card strong {
    display: block;
    margin: 10px 0 8px;
    color: #0f172a;
    font-size: 34px;
    line-height: 1;
  }

  .bg-ring {
    position: relative;
    width: 210px;
    height: 210px;
    border-radius: 50%;
    background:
      radial-gradient(
        circle at center,
        rgb(255 255 255 / 0%) 34%,
        rgb(14 165 233 / 0.12) 35%,
        rgb(14 165 233 / 0.06) 48%,
        transparent 49%
      ),
      radial-gradient(
        circle at center,
        rgb(255 255 255 / 0%) 57%,
        rgb(16 185 129 / 0.12) 58%,
        rgb(16 185 129 / 0.05) 68%,
        transparent 69%
      );
    filter: drop-shadow(0 0 26px rgb(56 189 248 / 12%));
    animation: ring-spin 16s linear infinite;

    &::before,
    &::after {
      position: absolute;
      border-radius: 50%;
      content: '';
    }

    &::before {
      inset: 18px;
      border: 1px dashed rgb(14 165 233 / 18%);
    }

    &::after {
      inset: 50%;
      width: 12px;
      height: 12px;
      margin: -6px;
      background: #0ea5e9;
      box-shadow: 0 0 16px rgb(14 165 233 / 45%);
    }
  }

  .brand-panel {
    position: relative;
    min-width: 0;
    padding: clamp(32px, 4vw, 56px) clamp(24px, 3.4vw, 44px);
    color: #f8fafc;
    background: linear-gradient(180deg, rgb(10 18 34 / 98%) 0%, rgb(15 23 42 / 98%) 52%, rgb(10 88 95 / 96%) 100%);

    &::before {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgb(148 163 184 / 0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgb(148 163 184 / 0.08) 1px, transparent 1px);
      background-size: 28px 28px;
      mask-image: linear-gradient(180deg, rgb(0 0 0 / 0.9), transparent 95%);
      content: '';
      animation: grid-drift 18s linear infinite;
    }

    &::after {
      position: absolute;
      bottom: -82px;
      left: -56px;
      width: 200px;
      height: 200px;
      border-radius: 999px;
      background: rgb(34 211 238 / 14%);
      content: '';
      filter: blur(2px);
    }
  }

  .eyebrow,
  .form-tag {
    margin: 0 0 14px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.24em;
  }

  .eyebrow {
    color: rgb(186 230 253 / 92%);
  }

  .brand-panel h1 {
    margin: 0;
    font-size: clamp(30px, 3.2vw, 40px);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: 0.02em;
  }

  .brand-copy {
    max-width: 28rem;
    margin: 18px 0 0;
    color: rgb(226 232 240 / 88%);
    font-size: 15px;
    line-height: 1.8;
  }

  .status-strip {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-top: 24px;
    padding: 10px 14px;
    border: 1px solid rgb(125 211 252 / 14%);
    border-radius: 999px;
    background: rgb(15 23 42 / 36%);
    color: rgb(186 230 253 / 92%);
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: #34d399;
    box-shadow: 0 0 14px rgb(52 211 153 / 70%);
  }

  .brand-metrics {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: clamp(32px, 7vw, 88px);
  }

  .metric-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 18px 20px;
    border: 1px solid rgb(125 211 252 / 12%);
    border-radius: 18px;
    background: linear-gradient(180deg, rgb(15 23 42 / 34%) 0%, rgb(15 23 42 / 18%) 100%);
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 4%);
    backdrop-filter: blur(10px);

    &::after {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: linear-gradient(90deg, rgb(34 211 238 / 0.18), transparent 30%);
      opacity: 0.5;
      content: '';
      pointer-events: none;
    }
  }

  .metric-value {
    font-size: 28px;
    font-weight: 700;
    line-height: 1;
  }

  .metric-label {
    color: rgb(226 232 240 / 80%);
    font-size: 13px;
    line-height: 1.6;
  }

  .signal-board {
    position: relative;
    margin-top: 16px;
    padding: 18px 20px;
    border: 1px solid rgb(125 211 252 / 12%);
    border-radius: 18px;
    background: rgb(15 23 42 / 22%);
    overflow: hidden;

    &::after {
      position: absolute;
      inset: -40% auto auto -20%;
      width: 140%;
      height: 1px;
      background: linear-gradient(90deg, transparent 0%, rgb(34 211 238 / 0.7) 50%, transparent 100%);
      box-shadow: 0 0 18px rgb(34 211 238 / 0.45%);
      content: '';
      animation: signal-scan 4.8s linear infinite;
    }
  }

  .signal-head {
    display: flex;
    justify-content: space-between;
    margin-bottom: 14px;
    color: rgb(148 163 184 / 88%);
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .signal-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }

  .signal-grid span {
    display: inline-flex;
    justify-content: center;
    padding: 10px 0;
    border: 1px solid rgb(148 163 184 / 12%);
    border-radius: 12px;
    background: rgb(15 23 42 / 44%);
    color: rgb(226 232 240 / 88%);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
  }

  .login-form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    padding: clamp(32px, 4vw, 56px) clamp(24px, 3.6vw, 48px);
    background: linear-gradient(180deg, rgb(255 255 255 / 88%) 0%, #fff 100%);
  }

  .form-header {
    margin-bottom: 28px;
  }

  .form-tag {
    color: #0f766e;
  }

  .form-header h2 {
    margin: 0;
    color: #0f172a;
    font-size: clamp(26px, 2.8vw, 32px);
    font-weight: 700;
    line-height: 1.2;
  }

  .form-copy {
    margin: 12px 0 0;
    color: #64748b;
    font-size: 14px;
    line-height: 1.7;
  }

  .login-info {
    :deep(.el-form-item) {
      margin-bottom: 22px;
    }

    :deep(.el-form-item__label) {
      margin-bottom: 8px;
      color: #334155;
      font-size: 13px;
      font-weight: 600;
    }

    :deep(.el-input__wrapper) {
      min-height: 48px;
      border-radius: 16px;
      box-shadow: 0 0 0 1px rgb(148 163 184 / 18%);
      background: rgb(248 250 252 / 90%);
      transition:
        box-shadow 0.2s ease,
        transform 0.2s ease;
    }

    :deep(.el-input__wrapper.is-focus) {
      box-shadow:
        0 0 0 1px rgb(14 165 233 / 35%),
        0 0 0 5px rgb(14 165 233 / 10%);
      transform: translateY(-1px);
    }

    :deep(.el-input__inner) {
      color: #0f172a;
      font-size: 15px;
    }

    :deep(.el-input__prefix-inner) {
      color: #0f766e;
    }
  }

  .login-button {
    width: 100%;
    height: 50px;
    margin-top: 8px;
    border: none;
    border-radius: 16px;
    background: linear-gradient(135deg, #0f766e 0%, #0284c7 100%);
    box-shadow: 0 18px 40px rgb(2 132 199 / 24%);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.08em;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      filter 0.2s ease;

    &:hover {
      filter: brightness(1.04);
      transform: translateY(-1px);
      box-shadow: 0 22px 48px rgb(2 132 199 / 28%);
    }

    &:active {
      transform: translateY(0);
    }
  }

  @media (width <=1200px) {
    padding: 20px;

    .login-shell {
      width: min(920px, calc(100vw - 5rem));
    }

    .bg-panel {
      width: 190px;
      opacity: 0.72;
    }

    .bg-network {
      opacity: 0.5;
    }
  }

  @media (width <=980px) {
    height: 100dvh;
    padding: 20px;

    .login-shell {
      grid-template-columns: 1fr;
      width: min(640px, 100%);
      max-height: 100%;
    }

    .bg-panel {
      display: none;
    }

    .bg-network {
      display: none;
    }

    .brand-panel {
      padding: 36px 28px 28px;
    }

    .brand-panel h1 {
      font-size: 30px;
    }

    .brand-metrics {
      margin-top: 36px;
    }

    .signal-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .login-form {
      padding: 36px 28px 40px;
    }
  }

  @media (width <=560px) {
    padding: 14px;

    .login-shell {
      width: 100%;
      border-radius: 24px;
    }

    .brand-metrics {
      grid-template-columns: 1fr;
    }
  }
}

@keyframes orbit-float {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }

  50% {
    transform: translate3d(24px, -18px, 0) scale(1.08);
  }
}

@keyframes grid-drift {
  0% {
    transform: translate3d(0, 0, 0);
  }

  100% {
    transform: translate3d(28px, 28px, 0);
  }
}

@keyframes signal-scan {
  0% {
    transform: translate3d(0, 0, 0) rotate(-6deg);
    opacity: 0;
  }

  12% {
    opacity: 1;
  }

  88% {
    opacity: 1;
  }

  100% {
    transform: translate3d(0, 240px, 0) rotate(-6deg);
    opacity: 0;
  }
}

@keyframes bar-rise {
  0%,
  100% {
    transform: scaleY(0.92);
    filter: brightness(0.94);
  }

  50% {
    transform: scaleY(1.06);
    filter: brightness(1.08);
  }
}

@keyframes panel-float {
  0%,
  100% {
    transform: translate3d(0, 0, 0);
  }

  50% {
    transform: translate3d(0, -10px, 0);
  }
}

@keyframes ring-spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

@keyframes particle-drift {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(0.95);
    opacity: 0.45;
  }

  50% {
    transform: translate3d(18px, -14px, 0) scale(1.08);
    opacity: 0.9;
  }
}

@keyframes pulse-flow {
  0% {
    transform: translateX(0);
    opacity: 0;
  }

  12% {
    opacity: 1;
  }

  88% {
    opacity: 1;
  }

  100% {
    transform: translateX(520%);
    opacity: 0;
  }
}

@keyframes node-pulse {
  0%,
  100% {
    transform: scale(0.95);
    box-shadow:
      0 0 0 6px rgb(14 165 233 / 8%),
      0 0 16px rgb(56 189 248 / 24%);
  }

  50% {
    transform: scale(1.12);
    box-shadow:
      0 0 0 10px rgb(14 165 233 / 12%),
      0 0 22px rgb(56 189 248 / 32%);
  }
}
</style>
