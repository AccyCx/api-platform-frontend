<template>
  <div class="table-box">
    <ProTable
      ref="proTable"
      :columns="columns"
      :request-api="getInterfaceInfoPage"
      :data-callback="dataCallback"
      @row-dblclick="handleRowDbClick"
    >
      <template #tableHeader>
        <el-button type="primary" :icon="CirclePlus" @click="openDrawer('新建接口')">新建接口</el-button>
      </template>

      <template #operation="scope">
        <el-button type="primary" link :icon="Lightning" @click="openInvokeDrawer(scope.row)">测试</el-button>
        <el-button type="primary" link :icon="EditPen" @click="openDrawer('修改接口', scope.row)">修改</el-button>
        <el-button v-if="scope.row.status === 0" type="success" link :icon="Position" @click="handleOnline(scope.row)"
          >发布</el-button
        >
        <el-button v-if="scope.row.status === 1" type="warning" link :icon="Remove" @click="handleOffline(scope.row)"
          >下线</el-button
        >
        <el-button type="danger" link :icon="Delete" @click="handleDelete(scope.row)">删除</el-button>
      </template>
    </ProTable>
    <InterfaceDrawer ref="drawerRef" />
    <InvokeDrawer ref="invokeDrawerRef" />
  </div>
</template>

<script setup lang="tsx" name="InterfaceList">
import { ref, reactive } from "vue";
import ProTable from "@/components/ProTable/index.vue";
import { ProTableInstance, ColumnProps } from "@/components/ProTable/interface";
import { CirclePlus, Delete, EditPen, Position, Remove } from "@element-plus/icons-vue";
import { getInterfaceInfoPage } from "@/api/modules/interfaceInfo";
import { ElMessage, ElMessageBox } from "element-plus";
import { onlineInterfaceInfo, offlineInterfaceInfo, deleteInterfaceInfo } from "@/api/modules/interfaceInfo";
import InterfaceDrawer from "../components/InterfaceDrawer.vue";
import { addInterfaceInfo, updateInterfaceInfo } from "@/api/modules/interfaceInfo";
import InvokeDrawer from "../components/InvokeDrawer.vue";
import { Lightning } from "@element-plus/icons-vue"; // 引入闪电图标

// ProTable 实例
const proTable = ref<ProTableInstance>();

// 数据脱壳回调：把 MyBatis-Plus 的 records 映射给 ProTable 的 list
const dataCallback = (data: any) => {
  return {
    list: data.records,
    total: data.total
  };
};

// 表格列配置
const columns = reactive<ColumnProps<any>[]>([
  { type: "index", label: "序号", width: 80 },
  { prop: "name", label: "接口名称", search: { el: "input" } },
  { prop: "description", label: "描述", search: { el: "input" } },
  {
    prop: "method",
    label: "请求方法",
    // 使用 TSX 渲染不同颜色的 Tag
    render: scope => {
      const method = scope.row.method?.toUpperCase();
      let tagType = "";
      if (method === "GET") tagType = "success";
      if (method === "POST") tagType = "warning";
      if (method === "DELETE") tagType = "danger";
      return <el-tag type={tagType}>{method}</el-tag>;
    }
  },
  { prop: "url", label: "接口地址" },
  {
    prop: "status",
    label: "状态",
    // 0: 下线(灰色/红色), 1: 上线(绿色)
    render: scope => {
      const isOnline = scope.row.status === 1;
      return <el-tag type={isOnline ? "success" : "info"}>{isOnline ? "已上线" : "已下线"}</el-tag>;
    }
  },
  { prop: "createTime", label: "创建时间", width: 180 },
  { prop: "operation", label: "操作", fixed: "right", width: 300 }
]);

// 发布接口
const handleOnline = (row: any) => {
  ElMessageBox.confirm(`确定要发布接口【${row.name}】吗？发布后系统将进行连通性测试。`, "温馨提示", { type: "warning" }).then(
    async () => {
      await onlineInterfaceInfo(row.id);
      ElMessage.success("发布成功！");
      proTable.value?.getTableList(); // 重新拉取表格数据，状态会自动变成绿色
    }
  );
};

// 下线接口
const handleOffline = (row: any) => {
  ElMessageBox.confirm(`确定要下线接口【${row.name}】吗？下线后用户将无法调用。`, "警告", { type: "warning" }).then(async () => {
    await offlineInterfaceInfo(row.id);
    ElMessage.success("下线成功！");
    proTable.value?.getTableList();
  });
};

// 删除接口
const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要彻底删除接口【${row.name}】吗？此操作不可逆！`, "危险操作", { type: "error" }).then(async () => {
    await deleteInterfaceInfo(row.id);
    ElMessage.success("删除成功！");
    proTable.value?.getTableList();
  });
};

// 获取抽屉实例的 ref
const drawerRef = ref<InstanceType<typeof InterfaceDrawer> | null>(null);

// 打开抽屉
const openDrawer = (title: string, row: any = {}) => {
  const params = {
    title,
    // 如果是修改，深拷贝一份数据过去；如果是新建，传空对象
    row: { ...row },
    // 动态决定点保存时调用哪个后端的接口
    api: title === "新建接口" ? addInterfaceInfo : updateInterfaceInfo,
    getTableList: proTable.value?.getTableList
  };
  drawerRef.value?.acceptParams(params);
};

const invokeDrawerRef = ref<InstanceType<typeof InvokeDrawer> | null>(null);

const openInvokeDrawer = (row: any) => {
  invokeDrawerRef.value?.acceptParams({ row });
};

// 双击表格行，直接打开“查看”抽屉
const handleRowDbClick = (row: any) => {
  openDrawer("查看接口", row);
};
</script>
