#!/usr/bin/env ruby
# Adds facesdk-ios SPM to the Cordova iOS .xcodeproj app target when xcodeproj gem is available.
require 'xcodeproj'

ios_dir = File.expand_path(ARGV[0] || '.')
proj_path = Dir[File.join(ios_dir, '*.xcodeproj')].first
abort('No .xcodeproj under platforms/ios') unless proj_path

PACKAGE_URL = 'https://github.com/identixia-IDV/facesdk-ios.git'
PACKAGE_VERSION = '1.3.2'
# The engine plus the ready-made UI flows the plugin presents (FaceFlowPresenter).
PRODUCT_NAMES = %w[IdentixiaFaceEngine IdentixiaFaceUI].freeze

project = Xcodeproj::Project.open(proj_path)
root = project.root_object

pkg = root.package_references.find do |ref|
  ref.respond_to?(:repositoryURL) && ref.repositoryURL == PACKAGE_URL
end

unless pkg
  pkg = project.new(Xcodeproj::Project::Object::XCRemoteSwiftPackageReference)
  pkg.repositoryURL = PACKAGE_URL
  pkg.requirement = { 'kind' => 'upToNextMajorVersion', 'minimumVersion' => PACKAGE_VERSION }
  root.package_references << pkg
end

app = project.targets.find { |t| t.respond_to?(:product_type) && t.product_type == 'com.apple.product-type.application' }
unless app
  warn 'No application target in Cordova iOS project'
  exit 0
end

PRODUCT_NAMES.each do |product_name|
  linked = app.package_product_dependencies.find do |dep|
    dep.respond_to?(:product_name) && dep.product_name == product_name
  end
  next if linked

  dep = project.new(Xcodeproj::Project::Object::XCSwiftPackageProductDependency)
  dep.product_name = product_name
  dep.package = pkg
  app.package_product_dependencies << dep
end

project.save
puts "[identixia-facesdk-cordova] Linked SPM #{PRODUCT_NAMES.join(', ')} @ #{PACKAGE_VERSION}"