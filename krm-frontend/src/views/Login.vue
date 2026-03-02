<script setup>
import { reactive, watch, ref } from 'vue';
import { User, Lock } from '@element-plus/icons-vue';
const loggerInfo = reactive({
  username: "",
  password: "",
});


const disableLogin = ref(true);

const loginRef = ref();
watch(
  () => [loggerInfo.username, loggerInfo.password],
  () => {
    loginRef.value.validate((valid) => {
      disableLogin.value = !valid;
    });
  },
  // { immediate: true }
);

const submitForm = (formName) => {
  // TODO submit form
  console.log('submit', loggerInfo);
};


const resetForm = (formName) => {
  loggerInfo.username = '';
  loggerInfo.password = '';
};



const rules = {
  username: [
    { required: true, message: 'Please input username', trigger: 'blur' },
    { message: 'Please input correct username', trigger: ['blur'] },
  ],
  password: [
    { required: true, message: 'Please input password', trigger: 'blur' },
    { min: 6, message: 'Password must be at least 6 characters', trigger: ['blur'] },
  ],
};


</script>

<template>
  <el-card style="max-width: 480px">
    <h2 class="text item">Login</h2>
    <el-form ref="loginRef" style="max-width: 600px" :model="loggerInfo" :rules="rules" label-width="auto">
      <el-form-item class="form-item" prop="username">
        <el-input placeholder="Enter Username" clearable :prefix-icon="User" v-model="loggerInfo.username" />
      </el-form-item>
      <el-form-item class="form-item" prop="password">
        <el-input placeholder="Enter Password" show-password :prefix-icon="Lock" v-model="loggerInfo.password"
          type="password" />
      </el-form-item>
      <el-form-item>
        <el-button :disabled="disableLogin" type="primary" @click="submitForm('loggerInfo')">Login</el-button>
        <el-button @click="resetForm('loggerInfo')">Reset</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<style scoped>
.form-item {
  width: 240px;
  margin: 0 auto 20px auto;
}
</style>
