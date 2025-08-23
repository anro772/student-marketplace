const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(
    {
      ...env,
      babel: {
        dangerouslyDisableDefaultRnTransforms: true,
      },
    },
    argv
  );

  // Customize the config before returning it.
  // Add any additional webpack configurations here if needed

  return config;
};