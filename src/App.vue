<script setup>
import { ref, computed, onUnmounted } from 'vue'


const mode = ref('countup') // countup | countdown
const time = ref(0)
const inputTime = ref(60)
const running = ref(false)
let timer = null


const displayTime = computed(() => {
const m = String(Math.floor(time.value / 60)).padStart(2, '0')
const s = String(time.value % 60).padStart(2, '0')
return `${m}:${s}`
})


function start() {
if (running.value) return


if (mode.value === 'countdown' && time.value === 0) {
time.value = inputTime.value
}


running.value = true
timer = setInterval(() => {
if (mode.value === 'countup') {
time.value++
} else {
time.value--
if (time.value <= 0) reset()
}
}, 1000)
}


function pause() {
running.value = false
clearInterval(timer)
}


function reset() {
pause()
time.value = 0
}


onUnmounted(() => clearInterval(timer))
</script>


<template>
<div class="container">
<h1>在线计时器</h1>


<select v-model="mode">
<option value="countup">正向计时</option>
<option value="countdown">倒计时</option>
</select>


<div v-if="mode === 'countdown'">
<input type="number" v-model="inputTime" /> 秒
</div>


<h2>{{ displayTime }}</h2>


<div class="buttons">
<button @click="start">开始</button>
<button @click="pause">暂停</button>
<button @click="reset">重置</button>
</div>
</div>
</template>


<style scoped>
.container {
text-align: center;
padding: 40px;
}
button {
margin: 5px;
padding: 8px 16px;
}
</style>