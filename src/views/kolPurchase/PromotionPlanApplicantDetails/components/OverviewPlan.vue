<template>
  <div class="kol_home fS12 col" v-loading="echartLoading">
    <!-- 商品信息描述 -->
    <div class="borderB pdB10 flex_inherit_center pdR150">
      <div v-for="item in headerList" class="flex">
         <div>
          <span class="mgR10">{{ item.name }}</span>
          <span class="span_col">{{ item.value }}</span>
         </div>
      </div>
    </div>
    <!-- echart图表展示 -->
    <div class="container" v-if="!(formData.isProjectDateEmpty && formData.isProjectContentLableEmpty && formData.isProjectLevelEmpty)">
      <el-row>
        <el-col :span="18">
          <div class="htitle" v-if="!formData.isProjectDateEmpty">方案节奏
            <BarStackNormalization v-if="formData.celebProjectDateInfosObj" ref="BarStackNormalization" :item="formData.celebProjectDateInfosObj"/>
          </div>
          <div class="htitle" v-if="!formData.isProjectContentLableEmpty">各平台达人类型占比
            <div class="flex_between_start  mgT-1">
              <div
                v-for="(item, index) in formData.celebProjectContentLableInfos"
                :class="{ 'chart_item_bar': item.xdata.length > 0 }"
              >
                <BarSimple v-if="item.xdata.length > 0" :item="item" :index="index" />
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="6" v-if="!formData.isProjectLevelEmpty">
          <div class="htitle">平台预计发布及量级情况</div>
          <div class="flex_column_start">
            <div
              v-for="(item, index) in formData.celebProjectLevelInfos"
              :class="{ 'chart_item': item.celebProjectLevelDtos.length > 0 }"
            >
            <div v-if="item.celebProjectLevelDtos.length > 0">
              <span>{{ item.platformName }}：总花费 {{  getAmountProcessing(item.expectedAmount) }}/{{getPercentageProcessing(item.expectedAmountRate)}}
                                          总数量 {{ getAmountProcessing(item.expectedCount) }}/{{ getPercentageProcessing(item.expectedCountRate) }}</span>
              <PieSimple :list="item.celebProjectLevelDtos" :index="index" />
            </div>
              
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div v-else>
      <el-empty description="这里还没有数据，去方案明细看看吧" />
    </div>
  </div>
</template>

<script>
// 组件
import BarStackNormalization from "./echartCom/BarStackNormalization";
import PieSimple from "./echartCom/PieSimple";
import BarSimple from "./echartCom/BarSimple";
// 接口
import { GetProjectOverviewInfo } from "@/api/kolPurchase/PromotionplanDetail";
// 公共方法
import { parseTime, getNameByValue ,number_format,getAmountProcessing,getPercentageProcessing} from '@/utils/index'

export default {
  components: {
    BarStackNormalization,
    PieSimple,
    BarSimple,
  },
  props: {
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    detailInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      formData: {
        isProjectContentLableEmpty: false,
        isProjectLevelEmpty: false,
        isProjectDateEmpty: false,
      },
      echartLoading:true,
      headerList:[]
    };
  },
  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - fetchBaseInfo()  查询base数据源
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
     getNameByValue,
     parseTime,
     number_format,
     getAmountProcessing,
     getPercentageProcessing,

    // 使用混入方法并处理返回结果
    getProjectOverviewInfo() {
      const params = {
        projectId: this.$route.query.id,
      };
      GetProjectOverviewInfo(params).then((res) => {
        if (res.data.res_status_code === "0") {
          const { res_content } = res.data;

          // 调用封装的函数处理数据
          this.handleOverviewData(res_content);
        } else {
          this.$message.error(res.data.res_message);
        }
      }).finally(() => {
        this.echartLoading = false
      }).catch(() => {
        this.formData.isProjectDateEmpty = true;
        this.formData.isProjectLevelEmpty = true;
        this.formData.isProjectContentLableEmpty = true;
      });
    },

    // 将数据处理提取到单独的函数中
    handleOverviewData(res_content) {
      // 判断是否为空并处理节奏、量级、达人类型数据
      const isProjectContentLableEmpty = this.checkEmpty(res_content.celebProjectContentLableInfos, "celebProjectContentLableDtos");
      const isProjectLevelEmpty = this.checkEmpty(res_content.celebProjectLevelInfos, "celebProjectLevelDtos");
      const isProjectDateEmpty = this.checkEmpty(res_content.celebProjectDateInfos, "celebProjectDateDtos");

      // 处理方案节奏数据
      !isProjectDateEmpty && this.celebProjectDateInfosHandle(res_content.celebProjectDateInfos, isProjectDateEmpty);

      // 处理平台预计发布及量级情况数据
      !isProjectLevelEmpty && this.celebProjectLevelInfosHandle(res_content.celebProjectLevelInfos, isProjectLevelEmpty);

      // 处理各平台达人类型占比数据
      !isProjectContentLableEmpty && this.celebProjectContentLableInfosHandle(res_content.celebProjectContentLableInfos, isProjectContentLableEmpty);

      // 更新表单数据
      this.updateFormData(res_content);
      
      // 更新 formatDate 状态
      this.formData.isProjectDateEmpty = isProjectDateEmpty;
      this.formData.isProjectLevelEmpty = isProjectLevelEmpty;
      this.formData.isProjectContentLableEmpty = isProjectContentLableEmpty;
    },

    // 提取检查是否为空数组的公共逻辑
    checkEmpty(array, key) {
      return array.every(item => item[key].length === 0);
    },

    // 更新表单数据
    updateFormData(res_content) {
      const {
        cost,
        expectedAmount,
        expectedAmountRate,
        expectedCount,
        expectedCountRate,
        publishedAmount,
        publishedAmountRate,
        publishedCount,
        publishedCountRate,
      } = res_content;

      // 更新表头数据
      this.headerList = [{
        name:'方案目标花费',
        value: getAmountProcessing(this.detailInfo.cost)
      },
      {
        name:'目标合作数',
        value: number_format(this.detailInfo.target_cooperation_num,0)
      },
      {
        name:'预计花费金额',
        value: this.baseInfoHandle(expectedAmount, expectedAmountRate)
      },
      {
        name:'预计发布数量',
        value: this.baseInfoHandle(expectedCount, expectedCountRate)
      },
      {
        name:'已发布金额',
        value: this.baseInfoHandle(publishedAmount, publishedAmountRate)
      },
      {
        name:'已发布数量',
        value: this.baseInfoHandle(publishedCount, publishedCountRate)
      }]
    },

    // 处理表头数据
    baseInfoHandle(num1,num2) {
      // num1 >10000 ? `${(num1 / 10000)}w` : num1  num2 * 100  num2.toFixed(0)
      return `${getAmountProcessing(num1)}/${getPercentageProcessing(num2)}`
    },

    // 处理数据
    celebProjectDateInfosHandle(celebProjectDateInfos) {
      let xAxisData = [];
      let dataMap = {}; // 动态存储每个平台的 expected 和 published 数组

      // 处理数据
      celebProjectDateInfos.forEach((platform) => {
        // 初始化每个平台的 expected 和 published 数组
        if (!dataMap[platform.platformCode]) {
          dataMap[platform.platformCode] = {
            expected: [],
            published: []
          };
        }

        platform.celebProjectDateDtos.forEach((dto) => {
          // 处理 publishTime 为 MM/DD 格式
          const formattedDate = this.formatDate(dto.publishTime);
          // 如果 xAxisData 没有当前日期，则添加进去
          if (!xAxisData.includes(formattedDate)) {
            xAxisData.push(formattedDate);
          }

          // 将 expectedCount 和 publishedCount 添加到相应平台的数组
          dataMap[platform.platformCode].expected.push(dto.expectedCount);
          dataMap[platform.platformCode].published.push(dto.publishedCount);
        });
      });
      // 输出结果
      this.$set(this.formData, "celebProjectDateInfosObj", { xAxisData, seriesData: dataMap });
    },

    // 格式化日期
    formatDate(dateString) {
      const date = new Date(dateString);
      return `${date.getMonth() + 1}/${date.getDate()}`;
    },

    // 获取平台名称
    getPlatformName(platformCode) {
      return this.baseInfo.cele_plateform_code && getNameByValue(
        this.baseInfo.cele_plateform_code,
        platformCode,
        "value",
        "name"
      );
    },

    // 处理平台预计发布及量级情况数据
    celebProjectLevelInfosHandle(celebProjectLevelInfos) {
      // 初始化结果数组
      const obj = this.baseInfo.platform_level.reduce((acc, cur) => {
        acc[cur.value] = cur.style_label;
        return acc;
      }, {});
      celebProjectLevelInfos.forEach((platform) => {
        platform.platformName = this.getPlatformName(platform.platformCode);
        // 过滤掉 expectedAmount 为 0 的数据
        platform.celebProjectLevelDtos = platform.celebProjectLevelDtos.filter((item) => item.expectedAmount > 0);
        platform.celebProjectLevelDtos = platform.celebProjectLevelDtos.map((item) => {
          return {
            ...item,
            value: item.expectedAmount,
            name: item.level,
            itemStyle: { color: obj[item.level] || "#d3d3d3" },
          };
        });
      });
      this.$set(this.formData, "celebProjectLevelInfos", celebProjectLevelInfos);
    },

    // 处理各平台达人类型占比数据
    celebProjectContentLableInfosHandle(celebProjectContentLableInfos) {
      // 初始化结果数组
      let result = [];

      // 处理数据
      celebProjectContentLableInfos.forEach((platform) => {
        // 提取 xdata 和 constList
        const xdata = [];
        const constList = [];
        const numList = [];

        platform.platformName = this.getPlatformName(platform.platformCode);
        platform.celebProjectContentLableDtos.forEach((dto) => {
          xdata.push(dto.contentLable);
          constList.push(dto.expectedAmount);
          numList.push(dto.expectedCount);
        });

        // 将处理结果推入 result 数组
        result.push({
          platformName: platform.platformName,
          xdata: xdata,
          constList: constList,
          numList: numList,
        });
      });
      this.$set(this.formData, "celebProjectContentLableInfos", result);
    },
  },
};
</script>

<style lang='scss' scoped>
.borderL {
  border-left: 1px solid #ebeef5;
}
chart_item_bar {
  width: 100%;
}
.chart_item_bar {
  width: 95%;
  margin-right: 20px;
}
.container {
  overflow-y: auto;
  max-height: calc(100vh - 300px);
}
.htitle {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  margin-top: 10px;
}
</style>