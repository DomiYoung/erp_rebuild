<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="Api接口耗时列表" name="first">
                <ApiConsumingTimeList :height="height-70"/>
            </el-tab-pane>
            <el-tab-pane label="Job耗时" name="second">
                <JobConsumingTime :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="task耗时" name="third">
                <TaskConsumingTime :height="height-50"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import ApiConsumingTimeList from "./components/ApiConsumingTimeList";
import JobConsumingTime from "./components/JobConsumingTime";
import TaskConsumingTime from "./components/TaskConsumingTime";

export default {
    name: "systemMonitor",
    components: { ApiConsumingTimeList,JobConsumingTime,TaskConsumingTime },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeName: 'first'
      };
    },
    methods: {
      handleClick(tab, event) {
        
      }
    }
  };
</script>