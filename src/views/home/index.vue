<template>
  <div class="home-container">
    <el-row :gutter="20" class="panel-group" v-loading="statLoading">
      <el-col :span="6">
        <el-card shadow="hover" class="card-panel">
          <div class="card-panel-description">
            <div class="card-panel-text">接口总数</div>
            <div class="card-panel-num">{{ statistics.totalNum ?? 0 }}</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="card-panel">
          <div class="card-panel-description">
            <div class="card-panel-text">已发布 (上线)</div>
            <div class="card-panel-num" style="color: #67c23a">{{ statistics.onlineNum ?? 0 }}</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="card-panel">
          <div class="card-panel-description">
            <div class="card-panel-text">已下线</div>
            <div class="card-panel-num" style="color: #f56c6c">{{ statistics.offlineNum ?? 0 }}</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="card-panel">
          <div class="card-panel-description">
            <div class="card-panel-text">今日调用峰值</div>
            <div class="card-panel-num" style="color: #409eff">模拟数据</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="24">
        <el-card shadow="hover" v-loading="chartLoading">
          <template #header>
            <div class="card-header">
              <span>🔥 接口调用次数 TOP 5 排行榜</span>
            </div>
          </template>
          <div id="topInvokeChart" style=" width: 100%;height: 400px"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts" name="home">
import { ref, onMounted, onBeforeUnmount } from "vue";
import * as echarts from "echarts";
import { getTopInvokeInterfaces, getInterfaceStatistics } from "@/api/modules/interfaceInfo";

// 状态定义
const statLoading = ref(false);
const chartLoading = ref(false);
const statistics = ref({
  totalNum: 0,
  onlineNum: 0,
  offlineNum: 0
});

const chartNames = ref<string[]>([]);
const chartData = ref<number[]>([]);
let myChart: echarts.ECharts | null = null;

/**
 * 1. 获取顶部统计数据 (对接 /statistics)
 */
const getStatsData = async () => {
  statLoading.value = true;
  try {
    const res = await getInterfaceStatistics();
    if (res.data) {
      // ✅ 核心修复：加上 as any，强行塞给 statistics 变量
      statistics.value = res.data as any;
    }
  } catch (error) {
    console.error("获取统计数据失败", error);
  } finally {
    statLoading.value = false;
  }
};

/**
 * 2. 获取图表排行数据 (对接 /top/invoke)
 */
const getChartData = async () => {
  chartLoading.value = true;
  try {
    const res = await getTopInvokeInterfaces();
    // ✅ 核心修复：把 res.data 抽出来断言为 any 数组
    const dataList = res.data as any;

    if (dataList && dataList.length > 0) {
      chartNames.value = dataList.map((item: any) => item.name);
      chartData.value = dataList.map((item: any) => item.totalNum);
      initChart();
    }
  } catch (error) {
    console.error("获取排行数据失败", error);
  } finally {
    chartLoading.value = false;
  }
};

/**
 * 3. ECharts 初始化逻辑
 */
const initChart = () => {
  const chartDom = document.getElementById("topInvokeChart");
  if (!chartDom) return;
  if (myChart) myChart.dispose();

  myChart = echarts.init(chartDom);
  const option = {
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: {
      type: "category",
      data: chartNames.value,
      axisTick: { alignWithLabel: true }
    },
    yAxis: { type: "value" },
    series: [
      {
        name: "总调用次数",
        type: "bar",
        barWidth: "40%",
        data: chartData.value,
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "#83bff6" },
            { offset: 0.5, color: "#188df0" },
            { offset: 1, color: "#188df0" }
          ])
        }
      }
    ]
  };
  myChart.setOption(option);
};

const resizeChart = () => myChart?.resize();

onMounted(() => {
  getStatsData();
  getChartData();
  window.addEventListener("resize", resizeChart);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", resizeChart);
  myChart?.dispose();
});
</script>

<style scoped lang="scss">
.home-container {
  width: 100%;
  padding: 20px;
  .panel-group {
    .card-panel {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 108px;
      .card-panel-description {
        text-align: center;
        .card-panel-text {
          margin-bottom: 8px;
          font-size: 14px;
          color: var(--el-text-color-secondary);
        }
        .card-panel-num {
          font-size: 24px;
          font-weight: bold;
        }
      }
    }
  }
}
</style>
