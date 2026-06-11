<template>
  <el-drawer v-model="drawerVisible" :destroy-on-close="true" size="600px" :title="drawerProps.title">
    <el-form ref="ruleFormRef" label-width="100px" :model="drawerProps.row" :rules="rules">
      <el-form-item label="接口名称" prop="name">
        <el-input v-model="drawerProps.row.name" placeholder="请填写接口名称" clearable />
      </el-form-item>

      <el-form-item label="请求方法" prop="method">
        <el-select v-model="drawerProps.row.method" placeholder="请选择请求方法" clearable>
          <el-option label="GET" value="GET" />
          <el-option label="POST" value="POST" />
          <el-option label="PUT" value="PUT" />
          <el-option label="DELETE" value="DELETE" />
        </el-select>
      </el-form-item>

      <el-form-item label="接口地址" prop="url">
        <el-input v-model="drawerProps.row.url" placeholder="例如: /api/name/get" clearable />
      </el-form-item>

      <el-form-item label="接口描述" prop="description">
        <el-input v-model="drawerProps.row.description" type="textarea" placeholder="请简要描述接口功能" />
      </el-form-item>

      <el-form-item label="请求参数" prop="requestParams">
        <el-input
          v-model="drawerProps.row.requestParams"
          type="textarea"
          :rows="3"
          placeholder="请输入 JSON 格式的请求参数示例"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="drawerVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage } from "element-plus";

const rules = reactive({
  name: [{ required: true, message: "请输入接口名称" }],
  url: [{ required: true, message: "请输入接口地址" }],
  method: [{ required: true, message: "请选择请求方法" }]
});

// 抽屉状态与接收的参数
const drawerVisible = ref(false);
const drawerProps = ref<any>({
  title: "",
  row: {},
  api: undefined,
  getTableList: undefined
});

// 接收父组件传过来的参数 (Geeker-Admin 的经典封装)
const acceptParams = (params: any) => {
  drawerProps.value = params;
  drawerVisible.value = true;
};

// 提交表单
const ruleFormRef = ref();
const handleSubmit = async () => {
  ruleFormRef.value.validate(async (valid: boolean) => {
    if (!valid) return;
    try {
      // 动态调用传进来的 API (可能是 add 也可能是 update)
      await drawerProps.value.api(drawerProps.value.row);
      ElMessage.success({ message: `${drawerProps.value.title}成功！` });
      drawerProps.value.getTableList(); // 刷新外面的表格
      drawerVisible.value = false; // 关闭抽屉
    } catch (error) {
      console.log(error);
    }
  });
};

// 暴露给父组件使用
defineExpose({ acceptParams });
</script>
