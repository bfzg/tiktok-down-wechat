import CButton from '@/components/ui/Button';
import { ApiResponse } from '@/service/types/down';
import { Text, Video, View } from '@tarojs/components';
import Taro from '@tarojs/taro';

interface IResourceProps {
  data: ApiResponse;
}

const Resource = ({ data }: IResourceProps) => {
  const handleDownload = (url: string, type: string) => {
    Taro.downloadFile({
      url,
      success: (res) => {
        if (res.tempFilePath) {
          if (type === 'video') {
            Taro.saveVideoToPhotosAlbum({
              filePath: res.tempFilePath,
              success: () => Taro.showToast({ title: '视频已保存', icon: 'success' }),
            });
          } else if (type === 'image') {
            Taro.saveImageToPhotosAlbum({
              filePath: res.tempFilePath,
              success: () => Taro.showToast({ title: '图片已保存', icon: 'success' }),
            });
          } else {
            // 音频直接存到本地临时目录
            Taro.saveFile({
              tempFilePath: res.tempFilePath,
              success: () => Taro.showToast({ title: '音频已保存', icon: 'success' }),
            });
          }
        }
      },
      fail: () => Taro.showToast({ title: '下载失败', icon: 'none' }),
    });
  };

  return (
    <View className="p-4">
      <Text className="block text-lg font-medium mb-3">{data.text}</Text>

      {data.medias.map((media, index) => (
        <View>
          <View key={index} className="mb-6 border rounded-lg overflow-hidden shadow">
            {media.media_type === 'video' && (
              <Video
                src={media.resource_url}
                poster={media.preview_url}
                controls
                className="w-full h-64"
              />
            )}

            {media.media_type === 'audio' && (
              <View className="p-4">
                <audio controls src={media.resource_url} className="w-full" />
              </View>
            )}
          </View>
          <View className="w-full flex justify-between items-center">
            <View>
              <Text className="text-sm text-gray-600">资源类型: {media.media_type}</Text>
            </View>
            <CButton
              className="m-0"
              text="下载"
              onClick={() => handleDownload(media.resource_url, media.media_type)}
            />
          </View>
        </View>
      ))}
    </View>
  );
};

export default Resource;
